import sys
import pandas as pd
from data_processing.processor import fetch_historical_data
from data_processing.sentiment_analyzer import analyze_news_sentiment
from ml_models.predictor import train_and_predict

for ticker in ["AAPL", "TSLA", "UNKNOWN_TICKER"]:
    print(f"\n--- Testing ticker: {ticker} ---")
    try:
        print("Testing fetch_historical_data...")
        hist = fetch_historical_data(ticker)
        print(f"History keys: {list(hist.keys()) if isinstance(hist, dict) else 'Not a dict'}")
        
        print("Testing analyze_news_sentiment...")
        sent = analyze_news_sentiment(ticker)
        print(f"Sentiment keys: {list(sent.keys()) if isinstance(sent, dict) else 'None'}")
        
        print("Testing train_and_predict...")
        pred = train_and_predict(ticker)
        print(f"Prediction keys: {list(pred.keys()) if isinstance(pred, dict) else 'None'}")
        if isinstance(pred, dict) and "error" in pred:
            print(f"Prediction Error: {pred['error']}")
        
    except Exception as e:
        print(f"Caught Exception for {ticker}: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
