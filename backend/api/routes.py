from fastapi import APIRouter, HTTPException
import logging
import requests
from typing import Dict, Any, List

from data_processing.processor import fetch_historical_data, fetch_stock_insights
from data_processing.sentiment_analyzer import analyze_news_sentiment
from ml_models.predictor import train_and_predict

router = APIRouter()

@router.get("/stock-data", response_model=Dict[str, Any])
def get_stock_data(ticker: str):
    """
    Returns historical data (dates, prices, volumes) for frontend charts.
    """
    if not ticker:
        raise HTTPException(status_code=400, detail="Ticker cannot be empty")

    resolved = _resolve_ticker(ticker)
    if not resolved:
        raise HTTPException(status_code=404, detail=f"Could not resolve '{ticker}' to a known ticker symbol")

    data = fetch_historical_data(resolved.upper())

    if "error" in data:
        raise HTTPException(status_code=400, detail=data["error"])

    return data

@router.get("/predict", response_model=Dict[str, Any])
def get_prediction(ticker: str):
    """
    Returns the selected stock prediction (current_price, predicted_price, trend, confidence).
    """
    if not ticker:
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    resolved = _resolve_ticker(ticker)
    if not resolved:
        raise HTTPException(status_code=404, detail=f"Could not resolve '{ticker}' to a known ticker symbol")

    try:
        prediction_result = train_and_predict(resolved.upper())
        
        if "error" in prediction_result:
            raise HTTPException(status_code=400, detail=prediction_result["error"])
            
        # Fetch Sentiment Analysis using dedicated module
        sentiment_result = analyze_news_sentiment(ticker.upper())
        
        if sentiment_result:
            prediction_result.update({
                "sentiment": sentiment_result.get("sentiment", "Neutral"),
                "sentiment_score": sentiment_result.get("score", 0.0),
                "headline": sentiment_result.get("headline", "N/A"),
                "link": sentiment_result.get("link", "#")
            })
        
        return prediction_result
    except Exception as e:
        import traceback
        logging.error(f"Prediction API Error: {e}\n{traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

def _resolve_ticker(query: str) -> str:
    """Resolve company name or ticker to a Yahoo Finance ticker symbol."""
    if not query:
        return ''

    # If user entered a plausible ticker already, use as-is
    candidate = query.strip().upper()
    if len(candidate) > 0 and all(c.isalnum() or c in ['.', '-', ':'] for c in candidate):
        return candidate

    try:
        search_url = f"https://query1.finance.yahoo.com/v1/finance/search?q={requests.utils.quote(query)}"
        r = requests.get(search_url, timeout=8)
        r.raise_for_status()
        data = r.json()

        quotes = data.get('quotes', [])
        if not quotes:
            return ''

        # Prefer symbol with exact name match or first quote
        for item in quotes:
            if item.get('longname', '').lower() == query.lower() or item.get('shortname', '').lower() == query.lower():
                return item.get('symbol', '').upper()

        return quotes[0].get('symbol', '').upper()
    except Exception as e:
        logging.warning(f"Ticker resolve error: {e}")
        return ''


@router.get("/stock-insights", response_model=Dict[str, Any])
def get_stock_insights(ticker: str):
    """
    Returns detailed stock insights including profile, statistics, dividends, and financial statements.
    """
    if not ticker:
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    resolved = _resolve_ticker(ticker)
    if not resolved:
        raise HTTPException(status_code=404, detail=f"Could not resolve '{ticker}' to a known ticker symbol")

    try:
        insight_data = fetch_stock_insights(resolved.upper())

        if "error" in insight_data:
            raise HTTPException(status_code=400, detail=insight_data["error"])

        return insight_data
    except Exception as e:
        import traceback
        logging.error(f"Stock Insights API Error: {e}\n{traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")


@router.get("/news", response_model=Dict[str, Any])
def get_news(ticker: str):
    """
    Returns all news articles for a ticker or company query with sentiment analysis.
    """
    if not ticker:
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    # resolve ticker by name if needed
    resolved_ticker = _resolve_ticker(ticker)
    if not resolved_ticker:
        raise HTTPException(status_code=404, detail=f"Could not resolve '{ticker}' to a known ticker symbol")

    try:
        sentiment_result = analyze_news_sentiment(resolved_ticker)

        return {
            "query": ticker,
            "ticker": resolved_ticker,
            "overall_sentiment": sentiment_result.get("sentiment", "Neutral"),
            "overall_score": sentiment_result.get("score", 0.0),
            "articles": sentiment_result.get("articles", [])
        }
    except Exception as e:
        import traceback
        logging.error(f"News API Error: {e}\n{traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")
