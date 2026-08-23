# 🎙️ AI Meeting Summarizer

An AI-powered web application that converts meeting audio into a text transcript and generates an organized meeting summary, key decisions, and actionable tasks.

The application is designed to reduce the time required to manually review meeting recordings and identify important outcomes.

---

## 🎥 Demo Video

Watch the walkthrough demonstrating audio upload, transcription, AI summary, key decisions, action items, and application settings:

▶️ **[Watch the AI Meeting Summarizer Demo Video on Google Drive](https://drive.google.com/file/d/1WcPvMj3MrvB7utzvx-flMpFcpfvbPUj2/view?usp=sharing)**

---

## 🚀 Features

- 🎙️ Upload meeting audio files
- 📝 Automatic speech-to-text transcription
- 🤖 AI-generated meeting summaries
- 🎯 Extracts important key decisions
- ✅ Generates action items from the meeting
- 🔍 Search and view meeting transcripts
- 📋 Interactive action-item checklist
- 📥 Download meeting reports
- ⚙️ Customizable application settings
- 🎨 Responsive and clean user interface
- 🌙 Light and dark theme support
- 🧪 Sample meeting data for testing

---

## 🧠 How It Works

The application follows a simple AI processing pipeline:

```text
    Meeting Audio
          ↓
    Speech-to-Text (ASR)
          ↓
    Meeting Transcript
          ↓
    LLM Processing
          ↓
    ┌───────────────┬────────────────┬─────────────────┐
    ↓               ↓                ↓
    Summary     Key Decisions    Action Items
    ↓               ↓                ↓
                 Meeting Results
```

### Processing Flow

1. The user uploads a meeting audio file.
2. The audio is sent to the speech-to-text service.
3. The generated transcript is passed to the LLM.
4. The LLM analyzes the transcript.
5. The application extracts:
   - Meeting summary
   - Key decisions
   - Action items
6. Results are displayed through the web interface.
7. Users can review and download the generated meeting report.

---

## 🛠️ Technology Stack

### Frontend
- Streamlit
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI

### AI / Machine Learning
- Groq Whisper for Automatic Speech Recognition (ASR)
- Groq LLM for meeting summarization and information extraction

### Audio Processing
- Web Audio API
- MediaRecorder API
- HTML5 Audio

### Data
- JSON-based sample meeting data
- Local temporary audio storage

---

## 📂 Project Structure

```text
MeetingSummarizer/
│
├── app.py                  # Streamlit application entry point
├── fastapi_app.py          # FastAPI backend
├── requirements.txt        # Python dependencies
├── .env.example            # Environment variable template
├── .gitignore              # Git ignored files
├── README.md               # Project documentation
│
├── data/
│   ├── sample_meetings.json
│   └── meetings_db.json
│
├── uploads/                # Temporary uploaded audio files
│
└── static/
    ├── index.html
    ├── css/
    │   └── styles.css
    └── js/
        ├── app.js
        └── visualizer.js
```

---

## 🔑 API Configuration

The application uses an API key for AI processing.

Create a `.env` file based on `.env.example`:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> **Important:** Never commit your `.env` file or API keys to GitHub. The repository only contains `.env.example` as a template. For Streamlit deployment, the API key should be added through Streamlit's Secrets configuration.

---

## 💻 Installation

### 1. Clone the repository
```bash
git clone https://github.com/abhilasha0412/MeetingSummarizer.git
cd MeetingSummarizer
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure environment variables
Create a `.env` file:
```bash
cp .env.example .env
```
Then add your Groq API key:
```env
GROQ_API_KEY=your_groq_api_key_here
```

---

## ▶️ Run the Application

### Option A: Streamlit Application (Recommended)
Run:
```bash
streamlit run app.py
```
The application will open at:
`http://localhost:8501`

### Option B: FastAPI Backend
To run the FastAPI backend separately:
```bash
uvicorn fastapi_app:app --reload --port 8000
```
The API will be available at:
`http://127.0.0.1:8000`

---

## 🌐 Deployment

The Streamlit version of the application can be deployed using **Streamlit Community Cloud**:

1. Push the project to GitHub.
2. Connect the GitHub repository to Streamlit Community Cloud.
3. Select the `main` branch.
4. Select `app.py` as the main file.
5. Add `GROQ_API_KEY` under Streamlit Secrets.
6. Deploy the application.

---

## 📊 Main Application Sections

- 🏠 **Home**: Provides the main dashboard where users can upload meeting audio and start processing.
- 📝 **Transcript**: Displays the generated meeting transcript for review with search and audio synchronization.
- 📋 **Summary**: Shows a concise AI-generated summary of the meeting with adjustable lengths.
- 🎯 **Key Decisions**: Displays important decisions and conclusions made during the meeting.
- ✅ **Action Items**: Extracts tasks from the meeting and displays information such as:
  - Task deliverable
  - Owner
  - Due date
  - Priority
  - Interactive completion checkbox
- ⚙️ **Settings**: Provides customization options such as:
  - Summary length
  - Language
  - Speaker information
  - Timestamp visibility
  - Theme
  - Report format

---

## 🔌 API Endpoints

The FastAPI backend provides the following endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the application |
| `GET` | `/api/health` | Checks backend/provider status |
| `GET` | `/api/sample-meetings` | Retrieves sample meetings |
| `POST` | `/api/upload` | Uploads an audio file |
| `POST` | `/api/process` | Processes a meeting and generates results |
| `GET` | `/api/history` | Retrieves meeting history |
| `GET` | `/api/history/{id}` | Retrieves a specific meeting |
| `POST` | `/api/copilot` | Allows questions based on meeting notes |
| `GET` | `/api/export/{id}/{format}` | Exports meeting results |
