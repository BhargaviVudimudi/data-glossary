# Data terminology catalog

A quick-reference flashcard glossary for the terminology that comes up constantly across data roles — Data Engineers, Data Analysts, Business Analysts, BI Developers, Data Scientists, Data Architects, ML Engineers, Analytics Engineers, Database Administrators, and Data Governance Analysts.

**[Live site → data-glossary.vercel.app](https://data-glossary.vercel.app)**

## What it does

- **160+ terms** spanning three difficulty tiers: Foundational, Intermediate, and Advanced/specialist
- **Flip-to-reveal flashcards** — each term has a plain-language definition plus a ready-to-say example sentence, not just a textbook definition
- **Filter by level and category** (Pipeline, Storage, Modeling, Governance, Metrics, Visualization, Machine Learning, AI & LLM, Cost & Ops, Collaboration, and more)
- **Search** across terms and definitions
- **Favorites and "known" tracking**, saved locally in your browser so progress persists between visits
- Covers everything from core fundamentals (SQL, ETL, KPI) to 2025–2026 trending vocabulary (RAG, Model Context Protocol, Apache Iceberg, dbt Fusion, data clean rooms, and more)

## Tech stack

- React + Vite
- [lucide-react](https://lucide.dev/) for icons
- No backend — data lives in a static array, progress is stored via `localStorage`

## Running locally

```bash
npm install
npm run dev
```

## Deploying

This project deploys automatically to Vercel on every push to `main`.

## Contributing

Found a term that's missing or a definition that could be clearer? Open an issue or a pull request.
