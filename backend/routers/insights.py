import os
import json
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Any
import anthropic
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))


class InsightRequest(BaseModel):
    columns: list[str]
    column_types: dict[str, str]
    numeric_columns: list[str]
    stats: dict[str, Any]
    cleaning_report: dict[str, Any]
    sample_rows: list[dict[str, Any]]


def _build_prompt(req: InsightRequest) -> str:
    stats_text = json.dumps(req.stats, indent=2)
    sample_text = json.dumps(req.sample_rows[:10], indent=2, default=str)
    report = req.cleaning_report

    return f"""You are a senior data analyst reviewing a dataset for business stakeholders.

Dataset Overview:
- Total rows (after cleaning): {report.get('cleaned_rows', 'N/A')}
- Columns: {', '.join(req.columns)}
- Numeric columns: {', '.join(req.numeric_columns) if req.numeric_columns else 'None'}
- Duplicates removed: {report.get('duplicates_removed', 0)}
- Missing values filled: {report.get('missing_values_filled', {})}

Column Types:
{json.dumps(req.column_types, indent=2)}

Statistical Summary (numeric columns):
{stats_text}

Sample Data (first 10 rows):
{sample_text}

Generate exactly 6 distinct business insights from this dataset. Each insight must be actionable and grounded in the actual data shown above.

Return a valid JSON array of exactly 6 objects. Each object must have these exact keys:
- "title": a short title (5-8 words)
- "insight": 2-3 sentences explaining the finding with specific numbers where possible
- "type": one of "trend", "anomaly", "summary", "recommendation", "distribution", "correlation"
- "priority": one of "high", "medium", "low"

Return ONLY the JSON array with no markdown, no explanation, no code blocks."""


@router.post("/insights")
async def generate_insights(req: InsightRequest):
    api_key = os.getenv("ANTHROPIC_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="ANTHROPIC_API_KEY is not configured on the server.",
        )

    prompt = _build_prompt(req)

    try:
        message = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1500,
            messages=[{"role": "user", "content": prompt}],
        )
        raw = message.content[0].text.strip()

        # Strip accidental markdown fences
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
            raw = raw.strip()

        insights = json.loads(raw)
        if not isinstance(insights, list):
            raise ValueError("Expected a JSON array.")

        return {"insights": insights}

    except json.JSONDecodeError as e:
        raise HTTPException(status_code=502, detail=f"AI returned malformed JSON: {e}")
    except anthropic.APIError as e:
        raise HTTPException(status_code=502, detail=f"Claude API error: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
