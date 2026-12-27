# YouTube Transcript Downloader

A lightweight full-stack web application that extracts available transcripts from YouTube videos and allows users to preview, copy, and download them as text files.

## Overview

YouTube Transcript Downloader simplifies the process of retrieving available video transcripts.

Instead of manually opening YouTube's transcript panel, selecting the text, and copying it, users can simply paste a YouTube video URL and retrieve the available transcript directly.

The application supports available transcript languages, including Malayalam.

## Features

- Extract available transcripts using a YouTube video URL.
- Support for multiple available transcript languages.
- Preview extracted transcript text.
- Copy the complete transcript with one click.
- Download transcripts as `.txt` files.
- Basic error handling for invalid URLs and unavailable transcripts.

## Tech Stack

**Frontend**

- React.js
- HTML
- CSS
- JavaScript
- Vite
- Lucide React

**Backend**

- Node.js
- Express.js

**Transcript Processing**

- Python
- youtube-transcript-api

## How It Works

1. The user enters a YouTube video URL.
2. React sends the URL to the Express backend.
3. The backend executes a Python transcript extraction script.
4. Python uses `youtube-transcript-api` to retrieve available captions.
5. The transcript is returned as JSON.
6. React displays the transcript and provides copy and download options.

## Project Structure

```text
youtube-video-transcript-downloader/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── transcript.py
│   ├── requirements.txt
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Python

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd youtube-video-transcript-downloader
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
npm run dev
```

### 3. Install Backend Dependencies

Open a separate terminal:

```bash
cd backend
npm install
```

### 4. Set Up Python Environment

```bash
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

### 5. Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

The frontend usually runs at:

`http://localhost:5173`

Open the frontend URL in your browser.

## Technologies and Implementation

- React manages the user interface and transcript display.
- Express provides the backend REST API.
- Node.js child processes execute the Python script.
- Python handles transcript retrieval.
- `youtube-transcript-api` retrieves available YouTube captions.
- JSON is used for communication between the Python script, backend, and frontend.

## Limitations

- Transcript extraction depends on captions being available and accessible.
- Some videos may not provide accessible transcripts.
- YouTube may restrict automated requests.
- The application does not generate transcripts from audio.
- The application does not include AI-based summarization or a database.
- The project is intended as a lightweight transcript retrieval utility.

## Learning Outcomes

This project provided practical experience with:

- React frontend development.
- REST API development using Express.
- Python and Node.js integration.
- Third-party library integration.
- JSON-based communication.
- Error handling and debugging.
- Unicode and Malayalam text encoding.

## Project Status

Core features implemented.

## Disclaimer

This project uses the third-party `youtube-transcript-api` Python library. It is not an official YouTube product and is not affiliated with or endorsed by YouTube. Transcript availability depends on YouTube's caption availability and access restrictions.
