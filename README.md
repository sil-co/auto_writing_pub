# Auto-Writing App
Generate entire books from a Markdown table of contents using OpenAI API (ChatGPT).

## Overview
![demo](/design/resources/images/demo.png)
Auto-Writing App is a full-stack application that provide a simple Markdown Editor for book.
Using the OpenAI API (ChatGPT), the app expands each chapter and section into into structured, text.
It's designed for creators, educators, and developers who want to generate content quickly and consistently.

## Features
- Book Generation from Markdown - Provide a Markdown TOC and generate full chapters automatically.
- Multi-language Support - Powered by i18next for easy localization.
- Live Markdown Preview - Built-in preview using `react-markdown`.
- Simple UI - Styled with TailwindCSS.
- Type-Safe Backend - Express + TypeScript + Prisma.
- PostgreSQL Database - Runs inside Docker for easy setup.
- OpenAI Integration - Uses GPT models to generate high-quality content.

---

## Tech Stack
### Frontend
- React
- TypeScript
- TailwindCSS
- i18next
- react-markdown
- Vite

### Backend
- Express
- TypeScript
- Prisma
- PostgreSQL (Docker)
- OpenAI API (ChatGPT)

---

## How to Start
- References: `backend/README.md and frontend/README.md`

---

## How It Works
1. Write or paste a Markdown table of contents (TOC) like this in the editor.
```md
# TypeScript Tutorial
## Overview
## JavaScript
### What is the difference between JS and TS
## TypeScript 
### Features
```
2. The frontend sends TOC to the backend.
3. The backend generates text using the OpenAI API.
4. The UI displays the generated chapters with real-time Markdown preview.
5. Content is saved in PostgreSQL via Prisma if user push save button.

---

## Project Structure
```
auto_writing_app/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── vite.config.ts
│   └── ...
│
└── backend/
    ├── src/
    │   └── server.ts
    ├── prisma/
    ├── docker-compose.yml
    └── ...
```

---

## Environment & Security
- Store your OpenAI API key in `.env` (never commit it).

---

## License
MIT License.
