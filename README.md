# AI Stock Predictor

![AI Stock Predictor Dashboard](assets/dashboard.png)

![Stock Insights and Prediction View](assets/stock-analysis.jpg)

## Overview
**AI Stock Predictor** is a full-stack web dashboard that analyzes stocks in real time, predicts the next trading day's closing price using Machine Learning, displays company fundamentals and analyst ratings, and scores recent news sentiment. FastAPI serves both the API and the dashboard from a single service, so it runs locally or in the cloud with one URL.

---

## Features
- **Next-Day Price Prediction** with predicted trend (`Upward` / `Downward`) and model confidence score.
- **Interactive Price Chart** powered by Chart.js combining historical closing prices and the forecasted point.
- **Stock Insights & Fundamentals:** Company snapshot, analyst consensus & rating breakdown, dividend metrics, Free Cash Flow, and Dividends Paid.
- **Detailed Metrics Table:** 52-week range, volume, P/E, EPS, beta, short ratio, debt/equity, and tooltips.
- **News & Sentiment Analysis:** Fetches recent Yahoo Finance headlines and classifies them as `Bullish`, `Bearish`, or `Neutral`.
- **Multi-Currency Support:** Automatically detects and formats currencies for global tickers (e.g., `AAPL`, `RELIANCE.NS`).
- **Popular Stocks, Watchlist & Glossary:** Quick regional filters, browser-saved watchlist, and beginner-friendly financial definitions.

---

## Architecture
```mermaid
flowchart LR
    U["Browser (HTML / CSS / JS + Chart.js)"] <-->|HTTP / JSON| F["FastAPI Server (backend/main.py)"]
    F --> R["API Routes (backend/api/routes.py)"]
    R --> DP["Data Processing (Yahoo Finance + Currency)"]
    R --> SA["Sentiment Analyzer (VADER)"]
    R --> ML["ML Predictor (Random Forest)"]
    DP --> YF["Yahoo Finance API"]
    SA --> YF
    ML --> DP
```

- FastAPI serves `frontend/index.html` at `/`, static assets under `/css` and `/js`, `/health` for Render health checks, and the API endpoints (`/predict`, `/stock-data`, `/stock-insights`, `/news`).

---

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Chart.js
- **Backend:** Python 3.10+, FastAPI, Uvicorn, Pydantic
- **Machine Learning & Data:** Scikit-Learn, Pandas, NumPy, yfinance, VADER Sentiment (`vaderSentiment`), Requests
- **Deployment:** Render (single-service Blueprint via `render.yaml`)

---

## ML Algorithm & Performance
- **Model:** `RandomForestRegressor` (`n_estimators=100`, `random_state=42`) from Scikit-Learn.
- **Training Data:** 5 years of daily historical data fetched from Yahoo Finance (falls back to `max` history if fewer than 50 rows).
- **Features (8):** `Open`, `High`, `Low`, `Close`, `Volume`, daily percentage `Return`, 10-day moving average (`MA_10`), and 50-day moving average (`MA_50`).
- **Target:** Next day's closing price (`Close.shift(-1)`).
- **Train / Test Split:** 80% training, 20% testing (`random_state=42`).
- **Performance / Confidence Calculation:**
  - The model is evaluated per ticker using **MSE** and **RMSE** on the test split.
  - Percentage error is computed as: `error_margin = (RMSE / mean(y_test)) × 100`.
  - Raw confidence is `100 − error_margin` (the UI displays a presentation-adjusted score clamped between `50.0%` and `98.5%`).
  - Because the model trains live on each ticker's historical data, accuracy varies by stock volatility and market conditions.

> **Disclaimer:** Predictions are for educational and analytical purposes only and are not financial advice.

---

## Project Structure
```plaintext
.
├── assets/
│   ├── dashboard.png            # Dashboard overview screenshot
│   └── stock-analysis.jpg       # Stock insights & prediction screenshot
├── backend/
│   ├── main.py                  # FastAPI entry point (serves API + frontend)
│   └── api/
│       └── routes.py            # /predict, /stock-data, /stock-insights, /news
├── data_processing/
│   ├── processor.py             # Historical data & stock fundamentals fetcher
│   ├── sentiment_analyzer.py    # VADER news sentiment analysis
│   └── currency_handler.py      # Currency detection & price formatting
├── ml_models/
│   └── predictor.py             # Feature engineering & Random Forest model
├── frontend/
│   ├── index.html               # Dashboard UI
│   ├── css/styles.css           # Dark theme styles
│   └── js/app.js                # API calls, Chart.js rendering, UI logic
├── requirements.txt             # Python dependencies
├── render.yaml                  # Render deployment Blueprint
├── .gitignore
└── README.md
```

---

## How to Run Locally
Requires **Python 3.10+** (3.12 or 3.13 recommended).

```bash
git clone https://github.com/Vishalscs2463/Ai-Stock-Market-Prediction.git
cd Ai-Stock-Market-Prediction
```

**Windows (PowerShell):**
```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn backend.main:app --reload
```

*Or with [`uv`](https://docs.astral.sh/uv/) (if `python` is not on your PATH or opens the Microsoft Store):*
```powershell
uv venv --python 3.13
uv pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn backend.main:app --reload
```

**macOS / Linux:**
```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn backend.main:app --reload
```

Wait until you see `Application startup complete.`, then open **`http://127.0.0.1:8000`**, enter a ticker (e.g., `AAPL`, `TSLA`, `MSFT`, `RELIANCE.NS`), and click **Predict Now**.

---

## Use Cases
- Quick research snapshot of a stock's price history, fundamentals, dividends, and analyst ratings.
- Learning how technical indicators (`MA_10`, `MA_50`, daily returns) and Random Forest regression work on real market data.
- Combining price trends with recent news sentiment before deeper fundamental research.
- Tracking favorite US and international stocks in a lightweight personal watchlist.

---

## Future Improvements
- **Model Caching:** Cache fetched data and trained models per ticker to speed up responses and reduce Yahoo Finance requests.
- **Time-Series Split & Real Metrics:** Switch from random split to chronological split and display actual `RMSE`, `MAE`, and `R²` on the dashboard.
- **Advanced Models:** Compare Random Forest with XGBoost, LSTM, or Prophet for multi-day forecasting.
- **Expanded Indicators:** Add RSI, MACD, and Bollinger Bands as ML features.
- **User Accounts & Alerts:** Persist watchlists across devices and add price/sentiment alerts.

---
## ⭐ Support
If this repository is useful for you, don't forget to give it a ⭐!
