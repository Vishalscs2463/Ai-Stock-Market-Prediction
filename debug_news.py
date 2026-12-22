import yfinance as yf
import json

tickers = ["AAPL", "TSLA", "MSFT", "GOOGL", "AMZN"]

for ticker in tickers:
    print(f"\n--- Ticker: {ticker} ---")
    stock = yf.Ticker(ticker)
    try:
        news = stock.news
        print(f"Number of news items: {len(news) if news else 0}")
        if news:
            for i, item in enumerate(news[:2]):
                print(f"Item {i} keys: {list(item.keys())}")
                print(f"Title: {item.get('title')}")
        else:
            print("News is empty or None")
    except Exception as e:
        print(f"Error fetching news for {ticker}: {e}")
