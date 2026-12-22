import yfinance as yf
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from data_processing.currency_handler import detect_currency_from_ticker, get_currency_symbol, format_price

def fetch_historical_data(ticker: str, period: str = "1mo") -> dict:
    """
    Fetches historical stock prices for a given ticker.
    """
    ticker = ticker.strip().upper()
    try:
        # Detect currency for this ticker
        currency = detect_currency_from_ticker(ticker)
        currency_symbol = get_currency_symbol(currency)
        
        stock = yf.Ticker(ticker)
        hist = stock.history(period=period)
        
        if hist.empty:
            # Check if it's a common suffix issue (e.g. RELIANCE vs RELIANCE.NS)
            if "." not in ticker:
                return {"error": f"No data found for '{ticker}'. If this is an international stock, try adding a suffix (e.g. {ticker}.NS, {ticker}.BO)."}
            return {"error": f"No data found for the ticker '{ticker}'."}
            
        # Clean data: handle missing values
        hist = hist.dropna()
        if hist.empty:
            return {"error": f"Insufficient data available for ticker '{ticker}'."}
        
        # Round the price columns
        hist['Close'] = hist['Close'].round(2)
        
        # Extract dates and closing prices
        prices = hist['Close'].tolist()
        dates = hist.index.strftime('%Y-%m-%d').tolist()
        volumes = hist['Volume'].tolist()
        
        # Create formatted prices with currency symbols
        prices_formatted = [format_price(p, currency) for p in prices]
        
        return {
            "dates": dates,
            "prices": prices,
            "prices_formatted": prices_formatted,
            "volumes": volumes,
            "current_price": prices[-1] if prices else 0.0,
            "current_price_formatted": format_price(prices[-1], currency) if prices else format_price(0.0, currency),
            "currency": currency,
            "currency_symbol": currency_symbol
        }
        
    except Exception as e:
        return {"error": str(e)}


def _df_to_latest_dict(df: pd.DataFrame) -> dict:
    """Convert a yfinance dataframe's latest column to plain values."""
    if df is None or df.empty:
        return {}

    try:
        latest_col = df.columns[0]
        latest_data = df.iloc[:, 0].dropna().to_dict()

        # Convert NumPy and other types to Python primitives
        return {str(k): float(v) if isinstance(v, (np.floating, np.integer, float, int)) else (str(v) if v is not None else None)
                for k, v in latest_data.items()}
    except Exception:
        return {}


def fetch_stock_insights(ticker: str) -> dict:
    """Fetches a range of stock metrics useful for dashboard insights."""
    ticker = ticker.strip().upper()
    try:
        stock = yf.Ticker(ticker)
        info = stock.info or {}

        if not info:
            return {"error": f"No details found for ticker '{ticker}'."}

        financials = _df_to_latest_dict(stock.financials)
        balance_sheet = _df_to_latest_dict(stock.balance_sheet)
        cashflow = _df_to_latest_dict(stock.cashflow)
        earnings = _df_to_latest_dict(stock.earnings)

        recommendations = {}
        try:
            rec_df = stock.recommendations
            if rec_df is not None and not rec_df.empty:
                latest_rec = rec_df.iloc[-1].to_dict()
                recommendations = {k: str(v) for k, v in latest_rec.items()}
        except Exception:
            recommendations = {}

        calendar_data = {}
        cal = stock.calendar
        if hasattr(cal, 'empty') and not cal.empty:
            for col in cal.columns:
                try:
                    val = cal[col].iloc[0]
                except Exception:
                    val = None
                calendar_data[str(col)] = str(val)
        elif isinstance(cal, dict):
            for k, v in cal.items():
                calendar_data[str(k)] = str(v)

        return {
            "ticker": ticker,
            "profile": {
                "name": info.get("longName") or info.get("shortName") or ticker,
                "exchange": info.get("exchange", "N/A"),
                "sector": info.get("sector", "N/A"),
                "industry": info.get("industry", "N/A"),
                "country": info.get("country", "N/A"),
                "city": info.get("city", "N/A"),
                "website": info.get("website", "N/A"),
                "fullTimeEmployees": info.get("fullTimeEmployees", "N/A"),
                "businessSummary": info.get("longBusinessSummary", "N/A")
            },
            "statistics": {
                "marketCap": info.get("marketCap"),
                "sharesOutstanding": info.get("sharesOutstanding"),
                "floatShares": info.get("floatShares"),
                "beta": info.get("beta"),
                "trailingPE": info.get("trailingPE"),
                "forwardPE": info.get("forwardPE"),
                "priceToSalesTrailing12Months": info.get("priceToSalesTrailing12Months"),
                "priceToBook": info.get("priceToBook"),
                "pegRatio": info.get("pegRatio"),
                "debtToEquity": info.get("debtToEquity"),
                "earningsQuarterlyGrowth": info.get("earningsQuarterlyGrowth"),
                "52WeekHigh": info.get("fiftyTwoWeekHigh"),
                "52WeekLow": info.get("fiftyTwoWeekLow"),
                "dayHigh": info.get("dayHigh"),
                "dayLow": info.get("dayLow"),
                "open": info.get("open"),
                "previousClose": info.get("previousClose"),
                "volume": info.get("volume"),
                "averageVolume": info.get("averageVolume"),
                "shortRatio": info.get("shortRatio")
            },
            "dividends": {
                "dividendYield": info.get("dividendYield"),
                "dividendRate": info.get("dividendRate"),
                "payoutRatio": info.get("payoutRatio"),
                "exDividendDate": info.get("exDividendDate"),
                "lastDividendValue": info.get("lastDividendValue")
            },
            "financials": {
                "incomeStatement": financials,
                "balanceSheet": balance_sheet,
                "cashflow": cashflow,
                "earnings": earnings
            },
            "recommendations": recommendations,
            "calendar": calendar_data,
            "timestamp": str(pd.Timestamp.now())
        }

    except Exception as e:
        return {"error": str(e)}


def fetch_raw_data_for_ml(ticker: str, period: str = "5y") -> pd.DataFrame:
    """
    Fetches a larger dataset for training the ML model.
    Tries specified period first, then falls back to 'max'.
    """
    ticker = ticker.strip().upper()
    stock = yf.Ticker(ticker)
    
    # Try the requested period
    hist = stock.history(period=period)
    
    # If too short or empty, try 'max'
    if hist.empty or len(hist) < 50:
        hist = stock.history(period="max")
        
    if hist.empty:
        raise ValueError(f"No historical data found for '{ticker}'.")
        
    hist = hist.dropna()
    return hist
