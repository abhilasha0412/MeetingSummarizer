# 🎙️ AI Meeting Summarizer

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%200.110+-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Streamlit](https://img.shields.io/badge/Streamlit-1.35+-FF4B4B.svg?logo=streamlit&logoColor=white)](https://streamlit.io)
[![Whisper ASR](https://img.shields.io/badge/ASR-Groq%20Whisper%20Large%20V3-0D9488.svg)](https://console.groq.com)
[![LLM Intelligence](https://img.shields.io/badge/LLM-Groq%20%2F%20Llama%20%2F%20Gemini-0F766E.svg)](https://groq.com)
[![Theme](https://img.shields.io/badge/Theme-Teal%20Calm-14B8A6.svg)](#-theme--styling-system)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **AI Meeting Summarizer** is a modern, high-performance meeting intelligence web platform. It automatically transcribes recorded and live meeting audio, generates structured executive summaries, extracts strategic decisions, tracks actionable deliverables with interactive checkboxes, and provides a customizable settings hub.

---

## 🚀 What's New in the Latest Version

### 🎨 1. Teal Calm Luxury Aesthetics
- Designed with the **Teal Calm** color palette (`#0D9488`, `#0F766E`, `#CCFBF1`, `#F0FDFA`, `#F8FEFD`).
- Modern typography using Google Fonts (**Poppins** for headings and **Inter** for readable body text).
- Seamless **Light & Dark Mode** toggle in the top navigation header with persistent theme states.

### 🧭 2. Dedicated Sidebar Navigation
- Fast switching between **Home Dashboard**, **Full Transcript**, **Executive Summary**, **Key Decisions**, **Action Items**, and **Settings**.
- Responsive layout adapting smoothly across desktop, tablet, and mobile displays.

### 🎙️ 3. Audio Ingestion & Live Player
- **Drag & Drop Audio Upload**: Supports `.mp3`, `.wav`, `.m4a`, `.webm`, `.ogg`, `.aac`, and `.flac` up to 200MB.
- **Live Microphone Recording**: Capture spoken meetings directly in the browser with live recording indicators and timer.
- **1-Click Sample Meetings**: Instant pre-loaded meeting presets (*Sprint Planning*, *Product Launch*, *Executive Sync*) for evaluation without needing audio files.
- **Integrated Audio Player Bar**: Play/pause, audio duration tracker, interactive seekbar scrubbing, and volume controls.

### 🔍 4. Searchable Transcript & Audio Sync
- **Real-Time Keyword Search**: Instantly filters dialogue lines with highlighted keyword matches.
- **Interactive Timestamp Seeking**: Click any timestamp (e.g. `00:00:16`) to jump the audio player to that exact second with active line highlighting.
- **Speaker Diarization**: Clear identification and tagging of individual speakers.

### 📝 5. Executive Summary with Depth Adjuster
- Switch between **Short**, **Medium**, and **Detailed** summary depths in real time.
- One-click copy tool to easily share summaries via Slack, Email, or Docs.

### 🎯 6. Key Decisions Tracker
- Dedicated strategic decision log documenting agreed consensus.
- Ability to add custom key decisions via modal forms and copy formatted bullet points.

### ✅ 7. Interactive Action Items Checklist
- Action items table with **Task**, **Owner**, **Due Date**, and **Priority** badges.
- Interactive checkboxes that dynamically strike through completed tasks and persist completion status.
- Modal to add new custom deliverables and delete finished tasks.

### 📊 8. Dynamic Status Footer Bar
- Live tracking of total audio duration (e.g., `25:48`) and upload timestamps (e.g., `22 Aug 2025, 10:30 AM`).
- Direct **Download Report** menu supporting **PDF** (print view), **Markdown (`.md`)**, **Plain Text (`.txt`)**, and **JSON (`.json`)**.

### ⚙️ 9. Preferences & Settings Hub
- **Language Selector**: Choose language for summaries and interface (English, Spanish, French, German, Hindi, Japanese, Chinese, Portuguese).
- **Summary Length Default**: Configure default summary granularity.
- **Display Toggles**: Enable/disable timestamps, speaker names, and auto-highlighting of key points.
- **Theme Palette Switcher**: Choose between *Teal Calm (Default)*, *Ocean Blue*, *Emerald Green*, *Purple Delight*, *Warm Coral*, *Dark*, and *Classic Light*.
- **Report Format Preferences**: Set default export type.
- **Workspace Data Management**: Clear and reset all local files and meeting records with one click.

---

## ✨ Key Feature Overview

| Feature | Description |
| :--- | :--- |
| 🎙️ **Multi-Format Audio Ingestion** | Drag-and-drop audio uploads, live microphone recording, and instant sample presets. |
| ⚡ **Real-Time Transcription (ASR)** | High-fidelity speech-to-text with clickable timestamps and speaker diarization. |
| 🧠 **Structured Action Intelligence** | Automatically extracts executive summaries, strategic decisions, and assigned action items. |
| ✅ **Interactive Task Management** | Check off completed deliverables, add new action items, and filter by status. |
| 🔍 **Live Transcript Search** | Instant keyword filtering and match highlighting with audio sync. |
| 🎨 **Teal Calm Design System** | Modern glassmorphic cards, responsive sidebar, and Dark/Light theme toggle. |
| 📤 **Multi-Format Report Export** | Export meeting reports to PDF, Markdown (`.md`), Plain Text (`.txt`), and JSON (`.json`). |
| ⚙️ **Settings & Preference Hub** | Full control over themes, languages, summary length, and visibility toggles. |

---

## 🎁 Free AI Integration Tools

The system works out-of-the-box with **100% free AI tools**:

| Provider | Role | Model / Capabilities | Free Tier Details |
| :--- | :--- | :--- | :--- |
| **[Groq Cloud API](https://console.groq.com)** *(Recommended)* | **ASR + LLM** | • `whisper-large-v3` for speech-to-text<br>• `openai/gpt-oss-120b` / `llama-3.3-70b` for JSON extraction | **100% Free**, sub-second inference (~500 tok/sec), no credit card needed. |
| **[Google Gemini API](https://aistudio.google.com)** | **ASR + LLM** | • `gemini-2.0-flash` multimodal audio understanding | **Free Tier** (15 requests/min, 1M context window). |
| **Smart Offline Fallback** | **Simulated NLP** | • Rule-based entity & action extractor with sample meetings | **Zero configuration** / instant evaluation mode. |

---

## 🏗️ Technical Architecture & Project Structure

```
MeetingSummerizer/
├── app.py                      # Streamlit deployment entrypoint (bundled UI)
├── fastapi_app.py              # FastAPI REST backend (ASR, LLM extraction, endpoints)
├── requirements.txt            # Python dependencies
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── README.md                   # Application documentation
├── data/
│   ├── sample_meetings.json    # Realistic sample meeting datasets
│   └── meetings_db.json        # Persistent JSON storage
├── uploads/                    # Temporary audio uploads directory
└── static/
    ├── index.html              # Modern single-page application structure
    ├── css/
    │   └── styles.css          # Teal Calm luxury CSS design system & themes
    └── js/
        ├── app.js              # State management, audio player, search, tasks, settings
        └── visualizer.js       # Live microphone audio visualizer
```

### Technology Stack:
- **Frontend**: Vanilla HTML5, Modern CSS3 (CSS Variables, Flexbox/Grid, Custom Animations), Vanilla JavaScript (ES6+)
- **Backend Options**: 
  - **Streamlit** (`app.py`) for one-click full-page deployment.
  - **FastAPI** (`fastapi_app.py`) for high-throughput REST API services.
- **Audio Processing**: Web Audio API, MediaRecorder API, HTML5 Audio Player.

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/MeetingSummerizer.git
cd MeetingSummerizer
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure API Keys (Optional)
Create a `.env` file (or configure directly in the UI Settings modal):
```bash
cp .env.example .env
```
Add your free Groq or Gemini API keys:
```env
GROQ_API_KEY=gsk_your_groq_api_key_here
GEMINI_API_KEY=AIza_your_gemini_api_key_here
```

### 4. Run the Application

#### Option A: Streamlit Web Dashboard
```bash
streamlit run app.py
```
Open your browser at **`http://localhost:8501`**

#### Option B: FastAPI REST Service & Static UI
```bash
uvicorn fastapi_app:app --reload --port 8000
```
Open your browser at **`http://127.0.0.1:8000`**

---

## 🛠️ API Endpoints Reference

| Method | Endpoint | Description | Payload / Query |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Serves the web frontend UI | None |
| `GET` | `/api/health` | Backend health & provider status check | None |
| `GET` | `/api/sample-meetings` | Retrieves pre-loaded meeting datasets | None |
| `POST` | `/api/upload` | Uploads audio recording file | `multipart/form-data` (`file`) |
| `POST` | `/api/process` | Generates summary, decisions & action items | `{"sample_id": "...", "provider": "groq"}` |
| `GET` | `/api/history` | Fetches list of saved meeting summaries | None |
| `GET` | `/api/history/{id}` | Fetches detailed data for a specific meeting | `id` (path param) |
| `POST` | `/api/copilot` | Queries meeting copilot in context of notes | `{"meeting_id": "...", "question": "..."}` |
| `GET` | `/api/export/{id}/{format}` | Exports meeting report (`markdown` / `json`) | `id`, `format` (path params) |

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
