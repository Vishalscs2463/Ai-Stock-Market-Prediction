# AI-Based Stock Market Analysis and Prediction System

A modern, full-stack web application that predicts stock prices using Machine Learning (Random Forest) and a FastAPI backend, presented via a sleek Dark Mode financial dashboard.

## Features
- **Modern UI**: Built with vanilla HTML/CSS/JS with a glassmorphism and neon-dark aesthetic.
- **FastAPI Backend**: High-performance Python backend serving historical data and predictions.
- **Machine Learning**: Uses a Scikit-Learn `RandomForestRegressor` trained on 5 years of historical data from Yahoo Finance to predict the next day's closing price.
- **Interactive Visualizations**: Beautiful, responsive line charts powered by Chart.js.

---

## Project Structure
```plaintext
ai_stock_predictor/
├── backend/
│   ├── main.py          # Entry point for FastAPI server
│   └── api/
│       ├── __init__.py
│       └── routes.py    # Request handlers for /predict and /stock-data
├── data_processing/
│   ├── __init__.py
│   └── processor.py     # Yahoo Finance historical data fetcher
├── ml_models/
│   ├── __init__.py
│   └── predictor.py     # Training and prediction logic (Random Forest)
├── frontend/
│   ├── index.html       # Main Dashboard UI
│   ├── css/
│   │   └── styles.css   # Modern Dark theme styles
│   └── js/
│       └── app.js       # Client-side API fetch and Chart.js rendering
├── requirements.txt     # Python dependencies
└── README.md            # This file
```

---

## Setup & Running Locally

### 1. Prerequisites
- Python 3.9+
- A modern web browser (Edge, Chrome, Safari, Firefox)

### 2. Install Backend Dependencies
Open your terminal inside the `ai_stock_predictor` root directory:

```bash
pip install -r requirements.txt
```

### 3. Start the Backend Server
Run the FastAPI application using Uvicorn:

```bash
uvicorn backend.main:app --reload
```
The server will now run at `http://127.0.0.1:8000`. Wait until you see `Application startup complete.`.

### 4. Open the Frontend
Since it is a vanilla HTML app, you can simply open the `index.html` file in your browser:
- Double-click `frontend/index.html` in your file explorer.
- **OR** run a local python server to serve the frontend:
  ```bash
  cd frontend
  python -m http.server 3000
  ```
  Then open `http://localhost:3000` in your browser.

### 5. Using the App
1. Enter a valid US stock ticker (e.g., `AAPL`, `TSLA`, `MSFT`) into the search bar.
2. Click **"Predict Now"**.
3. The server will fetch 5 years of historical data, train a Random Forest model on technical indicators (Moving Averages, Daily Returns), and display the predicted next-day close alongside an interactive chart.

---
*Developed as part of the AI-Based Stock Market Analysis Challenge.*
