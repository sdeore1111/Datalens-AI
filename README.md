# DataLens AI

<div align="center">

![DataLens AI Banner](screenshots/banner.png)

**Enterprise-grade data intelligence platform with AI-powered insights**

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-14+-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Claude AI](https://img.shields.io/badge/Claude_AI-Anthropic-CC785C?style=for-the-badge&logo=anthropic&logoColor=white)](https://anthropic.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

---

## The Problem

Real-world data is messy. Business teams spend hours — sometimes days — cleaning CSV exports, manually spotting outliers, and copy-pasting numbers into slide decks, only to end up with shallow summaries and no actionable direction.

**DataLens AI eliminates that gap.** Upload your data, and within seconds you have clean records, AI-generated insights, interactive visualisations, and natural-language explanations — no SQL, no Python, no data science degree required.

---

## Key Features

|     | Feature                      | Description                                                                                          |
| --- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| 📂  | **File Upload**              | Drag-and-drop CSV/Excel upload with instant preview                                                  |
| 🧹  | **Auto Data Cleaning**       | Detects and handles missing values, duplicates, and type mismatches automatically                    |
| 🤖  | **AI-Powered Insights**      | Claude AI analyses your dataset and surfaces trends, anomalies, and recommendations in plain English |
| 📊  | **Dynamic Charts**           | Auto-generated bar, line, scatter, and distribution charts tailored to your data's shape             |
| 📋  | **Interactive Table**        | Sort, filter, and paginate your cleaned dataset directly in the browser                              |
| 💬  | **Natural Language Summary** | Contextual narrative that explains what your data means — not just what it contains                  |
| ⚡  | **Real-Time Processing**     | Streaming API responses keep the UI responsive for large files                                       |

---

## Tech Stack

| Layer               | Technology                                                |
| ------------------- | --------------------------------------------------------- |
| **Frontend**        | Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Recharts |
| **Backend**         | Python 3.11, FastAPI, Uvicorn, Pandas, NumPy              |
| **AI**              | Anthropic Claude API (claude-sonnet-4-6)                  |
| **Data Processing** | Pandas, OpenPyXL, Python-Multipart                        |
| **Dev Tooling**     | ESLint, Prettier, Black, Ruff                             |

---

## Screenshots

> Replace the placeholder paths below with your actual screenshots.

| Upload & Preview                         | AI Insights                                  |
| ---------------------------------------- | -------------------------------------------- |
| ![Upload Screen](screenshots/upload.png) | ![Insights Screen](screenshots/insights.png) |

| Interactive Charts                | Cleaned Data Table              |
| --------------------------------- | ------------------------------- |
| ![Charts](screenshots/charts.png) | ![Table](screenshots/table.png) |

---

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com)

---

### Backend Setup

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a virtual environment
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create your environment file
cp .env.example .env
# Open .env and set your ANTHROPIC_API_KEY

# 5. Start the FastAPI server
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.  
Interactive docs: `http://localhost:8000/docs`

---

### Frontend Setup

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:8000

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## Project Structure

```
DataLens AI/
├── backend/
│   ├── main.py              # FastAPI app & route definitions
│   ├── cleaner.py           # Data cleaning logic
│   ├── insights.py          # Claude AI integration
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── app/                 # Next.js App Router pages
    ├── components/          # Reusable UI components
    ├── lib/                 # API client & utilities
    └── .env.example
```

---

## Why It Matters for Enterprise

Enterprise teams deal with data from dozens of sources — CRMs, ERPs, spreadsheet exports, third-party APIs — each with inconsistent formats, missing fields, and domain-specific quirks. Traditional BI tools require a trained analyst to set up pipelines before anyone can ask a question.

DataLens AI brings that capability to every business user:

- **Faster time-to-insight** — from raw file to actionable summary in under a minute
- **Reduced analyst bottleneck** — non-technical stakeholders can self-serve exploratory analysis
- **Consistent data quality** — automated cleaning rules applied uniformly across every upload
- **Audit-ready output** — cleaned datasets and AI reasoning are both surfaced and inspectable
- **No infrastructure overhead** — runs locally or deploys as a standard web service; no warehouse required

---

## API Reference

| Method | Endpoint              | Description                                         |
| ------ | --------------------- | --------------------------------------------------- |
| `POST` | `/upload`             | Upload a CSV or Excel file                          |
| `GET`  | `/insights/{file_id}` | Retrieve AI-generated insights for an uploaded file |
| `GET`  | `/data/{file_id}`     | Fetch the cleaned dataset as JSON                   |
| `GET`  | `/health`             | Health check                                        |

Full interactive documentation is available at `/docs` when the backend is running.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## Author

<div align="center">

**Suhas Shekar Deore**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/suhas-deore258/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sdeore1111)

_Building tools that turn raw data into real decisions._

</div>
