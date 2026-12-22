from data_processing.sentiment_analyzer import analyze_news_sentiment
import json

ticker = "TSLA"
result = analyze_news_sentiment(ticker)

print(f"Ticker: {ticker}")
print(f"Sentiment: {result['sentiment']}")
print(f"Score: {result['score']}%")
print(f"Headline: {result['headline']}")
print(f"Link: {result['link']}")
