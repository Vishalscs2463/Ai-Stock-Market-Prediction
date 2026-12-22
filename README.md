# AI-Based Stock Market Analysis and Prediction System

A full-stack web application that analyzes stocks, predicts next-day closing prices using Machine Learning (Random Forest), fetches company fundamentals & analyst ratings, and performs news sentiment analysis — served through a sleek Dark Mode dashboard.

---

## Live Website (Open on Any Computer)

No installation is needed to use the deployed app. Open it in any modern browser (Chrome, Edge, Safari, Firefox) on Windows, macOS, Linux, or mobile:

- **Live URL:** `https://<your-render-url>.onrender.com` *(replace with your actual URL from the Render dashboard under the `ai-stock-predictor` service)*

> **Note:** On Render's free tier, the app goes to sleep after ~15 minutes of inactivity. The first load after sleeping may take **30–60 seconds** while the server wakes up.

---

## Features
- **Modern Dark Dashboard**: Responsive HTML/CSS/JS UI with interactive **Chart.js** price & prediction charts.
- **FastAPI Single-Service Backend**: Serves both the API endpoints and the frontend webpage from a single server (no separate frontend server required).
- **ML Price Prediction**: Trains a Scikit-Learn `RandomForestRegressor` on historical Yahoo Finance data to predict the next day's closing price with trend and confidence.
- **Stock Insights & Fundamentals**: Displays company snapshot, analyst consensus & rating breakdown, dividend metrics, and cash flow (including Free Cash Flow and Dividends Paid).
- **News & Sentiment Analysis**: Uses **VADER** sentiment analysis on recent stock news headlines.
- **Multi-Currency Support**: Automatically formats prices based on the stock exchange (e.g., US `AAPL`, India `RELIANCE.NS`).
- **Watchlist & Glossary**: Save stocks locally in the browser and look up key financial terms.

---

## Project Structure
```plaintext
.
├── backend/
│   ├── main.py                  # FastAPI entry point (serves API + frontend)
│   └── api/
│       └── routes.py            # /predict, /stock-data, /stock-insights, /news
├── data_processing/
│   ├── processor.py             # Yahoo Finance historical data & fundamentals fetcher
│   ├── sentiment_analyzer.py    # VADER news sentiment analyzer
│   └── currency_handler.py      # Currency detection & formatting
├── ml_models/
│   └── predictor.py             # Random Forest training & prediction logic
├── frontend/
│   ├── index.html               # Main dashboard UI
│   ├── css/styles.css           # Dark theme styling
│   └── js/app.js                # API client, Chart.js rendering, UI logic
├── requirements.txt             # Python dependencies
├── render.yaml                  # Render Blueprint deployment config
├── .gitignore
└── README.md
```

---

## Run Locally on Any Computer

### Prerequisites
- **Git** (optional, to clone the repository)
- **Python 3.10+** (Python **3.12** or **3.13** recommended for smooth ML package installation)
- A modern web browser

### 1. Clone the Repository
```bash
git clone https://github.com/Vishalscs2463/Ai-Stock-Market-Prediction.git
cd Ai-Stock-Market-Prediction
```

### 2. Set Up Virtual Environment & Install Dependencies

**Windows (PowerShell):**
```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```
*(If `python` isn't found or opens the Microsoft Store, install Python from https://www.python.org/downloads/ — check **"Add Python to PATH"** — or use [`uv`](https://docs.astral.sh/uv/):)*
```powershell
uv venv --python 3.13
uv pip install -r requirements.txt
```

**macOS / Linux:**
```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

### 3. Start the Server

**Windows (PowerShell):**
```powershell
.venv\Scripts\python.exe -m uvicorn backend.main:app --reload
```

**macOS / Linux:**
```bash
.venv/bin/uvicorn backend.main:app --reload
```

Wait until you see `Application startup complete.`

### 4. Open the Webpage
Open your browser and go to:

```
http://127.0.0.1:8000
```

FastAPI serves both the dashboard UI and all API endpoints automatically from this single URL.

*(Optional: you can also open `frontend/index.html` directly or with VS Code Live Server on port `5501` — `frontend/js/app.js` automatically falls back to `http://127.0.0.1:8000` for API requests.)*

---

## API Endpoints
| Endpoint | Description |
|---|---|
| `GET /` | Serves the dashboard webpage |
| `GET /health` | Health check (`{"status": "ok"}`) |
| `GET /predict?ticker=AAPL` | Next-day prediction, trend, confidence, and top headline sentiment |
| `GET /stock-data?ticker=AAPL` | Historical closing prices, dates, and volumes |
| `GET /stock-insights?ticker=AAPL` | Company profile, stats, dividends, analyst ratings, and financials |
| `GET /news?ticker=AAPL` | Recent news articles with sentiment scores |

---

## Deploy Your Own Copy on Render
1. Push this repository to your GitHub account.
2. Go to [Render Dashboard](https://dashboard.render.com) → **New +** → **Blueprint**.
3. Connect the repository — Render automatically detects [render.yaml](render.yaml) and deploys it.
4. Copy the generated `https://...onrender.com` URL and share it (or paste it into the **Live Website** section above).

---

## Using the App
1. Enter a valid stock ticker (e.g., `AAPL`, `TSLA`, `MSFT`, or international tickers like `RELIANCE.NS`, `TCS.NS`).
2. Click **"Predict Now"**.
3. View the **Stock Insights & Fundamentals**, predicted next-day close, interactive price chart, and detailed metrics table.
4. Use the **News & Sentiment** tab for recent headlines and sentiment breakdown.

---
*Developed as part of the AI-Based Stock Market Analysis Challenge.*
