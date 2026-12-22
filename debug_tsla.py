import sys
import pandas as pd
from data_processing.processor import fetch_historical_data
from data_processing.sentiment_analyzer import analyze_news_sentiment
from ml_models.predictor import train_and_predict

ticker = "TSLA"
print(f"--- Testing ticker: {ticker} ---")
print("Testing analyze_news_sentiment...")
sent = analyze_news_sentiment(ticker)
print(f"Sentiment result: {sent}")

print("\nTesting train_and_predict...")
pred = train_and_predict(ticker)
print(f"Prediction result: {pred}")
