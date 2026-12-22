import yfinance as yf
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import os
from datetime import datetime, timedelta
import re

def analyze_news_sentiment(ticker: str) -> dict:
    """
    Fetches recent news for a ticker and calculates sentiment score using VADER.
    Returns overall sentiment and individual article sentiments.
    """
    try:
        news_data = fetch_news_sentiment(ticker)

        if not news_data.get('articles'):
            return {
                "sentiment": "Neutral",
                "score": 0.0,
                "headline": "No recent news found.",
                "articles": []
            }

        # Calculate overall sentiment from news articles
        scores = [article.get('score', 0) for article in news_data['articles'] if 'score' in article]
        if not scores:
            return {
                "sentiment": "Neutral",
                "score": 0.0,
                "headline": "No sentiment data available.",
                "articles": news_data['articles']
            }

        avg_score = sum(scores) / len(scores)

        sentiment = "Neutral"
        if avg_score > 0.05:
            sentiment = "Bullish"
        elif avg_score < -0.05:
            sentiment = "Bearish"

        return {
            "sentiment": sentiment,
            "score": round(avg_score * 100, 1),
            "headline": news_data['articles'][0]["title"] if news_data['articles'] else "N/A",
            "link": news_data['articles'][0]["link"] if news_data['articles'] else "#",
            "articles": news_data['articles']
        }
    except Exception as e:
        print(f"Sentiment Analysis Error: {e}")
        return {
            "sentiment": "Neutral",
            "score": 0.0,
            "headline": "Error analyzing sentiment.",
            "articles": []
        }

def fetch_news_sentiment(ticker: str) -> dict:
    """Original news fetching logic."""
    try:
        stock = yf.Ticker(ticker)
        news = stock.news

        if not news:
            return {"articles": []}

        analyzer = SentimentIntensityAnalyzer()
        articles = []

        for item in news[:10]:
            if item is None: continue

            title = item.get('title')
            link = item.get('link')

            if not title and 'content' in item:
                title = item['content'].get('title')
                link = item['content'].get('clickThroughUrl') or item['content'].get('canonicalUrl')

            if isinstance(link, dict):
                link = link.get('url')

            if title:
                polarity = analyzer.polarity_scores(title)
                if polarity and 'compound' in polarity:
                    score = polarity['compound']
                    article_sentiment = "Neutral"
                    if score > 0.05:
                        article_sentiment = "Bullish"
                    elif score < -0.05:
                        article_sentiment = "Bearish"

                    articles.append({
                        "title": title,
                        "link": link if isinstance(link, str) else "#",
                        "sentiment": article_sentiment,
                        "score": round(score * 100, 1),
                        "source": "News",
                        "is_prominent": False
                    })

        return {"articles": articles}
    except Exception as e:
        print(f"News fetch error: {e}")
        return {"articles": []}
