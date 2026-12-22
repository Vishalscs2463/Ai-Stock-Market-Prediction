from data_processing.sentiment_analyzer import analyze_news_sentiment

tickers = ["AAPL", "TSLA", "MSFT"]
for ticker in tickers:
    result = analyze_news_sentiment(ticker)
    print(f"Ticker: {ticker}")
    print(f"Result: {result}")
    print("-" * 20)
