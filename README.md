The English version is the bottom.

# 自動執筆アプリ
OpenAI API (ChatGPT) を使用して、Markdown の目次から書籍全体を生成します。

## 概要
![demo](/design/resources/images/demo.png)
自動執筆アプリは、書籍用のシンプルな Markdown エディターを提供するフルスタックアプリケーションです。
OpenAI API (ChatGPT) を使用して、各章とセクションを構造化されたテキストに展開します。
コンテンツを迅速かつ一貫して生成したいクリエイター、教育者、開発者向けに設計されています。

## 機能
- Markdown からの書籍生成 - Markdown の目次を提供し、章全体を自動生成します。
- 多言語サポート - i18next を搭載し、ローカライズが容易です。
- ライブ Markdown プレビュー - `react-markdown` を使用した組み込みプレビュー。
- シンプルな UI - TailwindCSS でスタイル設定されています。
- タイプセーフなバックエンド - Express + TypeScript + Prisma。
- PostgreSQLデータベース - Docker内で実行されるため、簡単にセットアップできます。
- OpenAIとの統合 - GPTモデルを使用して高品質なコンテンツを生成します。

---

## 技術スタック
### フロントエンド
- React
- TypeScript
- TailwindCSS
- i18next
- react-markdown
- Vite

### バックエンド
- Express
- TypeScript
- Prisma
- PostgreSQL (Docker)
- OpenAI API (ChatGPT)

---

## 開始方法
- 参考資料: `backend/README.md および frontend/README.md`

---

## 仕組み
1. エディターに、以下のようなMarkdownの目次（TOC）を記述または貼り付けます。
```md
# TypeScript チュートリアル
## 概要
## JavaScript
### JS と TS の違い
## TypeScript
### 機能
```
2. フロントエンドがバックエンドに目次を送信します。
3. バックエンドが OpenAI API を使用してテキストを生成します。
4. UI は生成された章をリアルタイムの Markdown プレビューとともに表示します。
5. ユーザーが保存ボタンを押すと、コンテンツは Prisma 経由で PostgreSQL に保存されます。

---

## プロジェクト構造
```
auto_writing_app/
│
├── frontend/
│ ├── public/
│ ├── src/
│ ├── vite.config.ts
│ └── ...
│
└── backend/
├── src/
│ └── server.ts
├── prisma/
├── docker-compose.yml
└── ...
```

---

## 環境とセキュリティ
- OpenAI API キーを `.env` に保存します（コミットしないでください）。

---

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
