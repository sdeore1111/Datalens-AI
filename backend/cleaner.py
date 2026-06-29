"""
Data cleaning pipeline using Pandas.
Handles: missing values, duplicates, column name standardization, type detection.
"""
from __future__ import annotations

import re
import io
from typing import Any

import pandas as pd


def _standardize_column_name(name: str) -> str:
    """Convert any column name to snake_case."""
    name = str(name).strip()
    name = re.sub(r"[\s\-]+", "_", name)
    name = re.sub(r"[^\w]", "", name)
    name = re.sub(r"_+", "_", name)
    return name.lower().strip("_")


def _detect_dtype(series: pd.Series) -> str:
    if pd.api.types.is_integer_dtype(series):
        return "integer"
    if pd.api.types.is_float_dtype(series):
        return "float"
    if pd.api.types.is_bool_dtype(series):
        return "boolean"
    if pd.api.types.is_datetime64_any_dtype(series):
        return "datetime"
    # Try coercing to numeric
    coerced = pd.to_numeric(series.dropna(), errors="coerce")
    if coerced.notna().all() and len(coerced) > 0:
        return "float"
    return "string"


def _try_parse_dates(series: pd.Series) -> pd.Series:
    """Attempt to parse a string column as datetime."""
    try:
        parsed = pd.to_datetime(series, infer_datetime_format=True, errors="coerce")
        if parsed.notna().mean() > 0.8:
            return parsed
    except Exception:
        pass
    return series


def clean_dataframe(df: pd.DataFrame) -> dict[str, Any]:
    original_shape = df.shape

    # 1. Standardize column names
    original_cols = df.columns.tolist()
    df.columns = [_standardize_column_name(c) for c in df.columns]
    col_rename_map = dict(zip(original_cols, df.columns.tolist()))

    # 2. Drop fully empty rows and columns
    df = df.dropna(how="all")
    df = df.dropna(axis=1, how="all")

    # 3. Remove duplicate rows
    duplicates_removed = int(df.duplicated().sum())
    df = df.drop_duplicates()

    # 4. Coerce numeric columns; try date parsing on string columns
    for col in df.columns:
        if df[col].dtype == object:
            # Try numeric coercion first
            coerced = pd.to_numeric(df[col], errors="coerce")
            if coerced.notna().sum() / max(len(df), 1) > 0.8:
                df[col] = coerced
            else:
                df[col] = _try_parse_dates(df[col])

    # 5. Fill missing values per column type
    missing_before: dict[str, int] = {}
    for col in df.columns:
        n_missing = int(df[col].isna().sum())
        if n_missing > 0:
            missing_before[col] = n_missing
            if pd.api.types.is_numeric_dtype(df[col]):
                df[col] = df[col].fillna(df[col].median())
            elif pd.api.types.is_datetime64_any_dtype(df[col]):
                df[col] = df[col].fillna(method="ffill").fillna(method="bfill")
            else:
                df[col] = df[col].fillna("Unknown")

    # 6. Detect column types
    column_types: dict[str, str] = {col: _detect_dtype(df[col]) for col in df.columns}

    # 7. Serialize — convert timestamps to ISO strings
    for col in df.columns:
        if pd.api.types.is_datetime64_any_dtype(df[col]):
            df[col] = df[col].dt.strftime("%Y-%m-%d")

    cleaned_shape = df.shape

    # Summary statistics for numeric columns
    numeric_cols = [c for c, t in column_types.items() if t in ("integer", "float")]
    stats: dict[str, Any] = {}
    for col in numeric_cols:
        s = df[col].describe()
        stats[col] = {
            "min": round(float(s["min"]), 4),
            "max": round(float(s["max"]), 4),
            "mean": round(float(s["mean"]), 4),
            "std": round(float(s["std"]), 4),
            "median": round(float(df[col].median()), 4),
        }

    return {
        "data": df.where(pd.notnull(df), None).to_dict(orient="records"),
        "columns": df.columns.tolist(),
        "column_types": column_types,
        "numeric_columns": numeric_cols,
        "stats": stats,
        "cleaning_report": {
            "original_rows": original_shape[0],
            "original_cols": original_shape[1],
            "cleaned_rows": cleaned_shape[0],
            "cleaned_cols": cleaned_shape[1],
            "duplicates_removed": duplicates_removed,
            "missing_values_filled": missing_before,
            "column_renames": {k: v for k, v in col_rename_map.items() if k != v},
        },
    }


def parse_file(content: bytes, filename: str) -> pd.DataFrame:
    ext = filename.rsplit(".", 1)[-1].lower()
    if ext == "csv":
        for enc in ("utf-8", "latin-1", "cp1252"):
            try:
                return pd.read_csv(io.BytesIO(content), encoding=enc)
            except UnicodeDecodeError:
                continue
        raise ValueError("Could not decode CSV file.")
    elif ext in ("xlsx", "xls"):
        return pd.read_excel(io.BytesIO(content))
    else:
        raise ValueError(f"Unsupported file type: .{ext}")
