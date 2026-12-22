"""
Currency handling module for stock price conversion.
Detects currency based on ticker exchange suffix and provides conversion utilities.
"""

import yfinance as yf
from typing import Tuple

# Currency symbol mapping
CURRENCY_SYMBOLS = {
    "USD": "$",
    "INR": "₹",
    "EUR": "€",
    "GBP": "£",
    "JPY": "¥",
    "CHF": "Fr",
    "CAD": "C$",
    "AUD": "A$",
    "SGD": "S$",
    "HKD": "HK$",
    "CNY": "¥",
    "BRL": "R$",
    "MXN": "$",
    "ZAR": "R",
    "KRW": "₩",
    "SEK": "kr",
    "NOK": "kr",
    "DKK": "kr",
    "PLN": "zł",
}

# Ticker suffix to currency mapping
TICKER_CURRENCY_MAP = {
    # US Exchanges
    "": "USD",  # No suffix = US stock
    ".US": "USD",
    
    # Indian Exchanges
    ".NS": "INR",  # NSE (National Stock Exchange)
    ".BO": "INR",  # BSE (Bombay Stock Exchange)
    
    # European Exchanges
    ".DE": "EUR",  # Deutsche Börse (Germany)
    ".PA": "EUR",  # Euronext Paris (France)
    ".MI": "EUR",  # Borsa Italiana (Italy)
    ".MA": "EUR",  # Madrit Stock Exchange (Spain)
    ".AS": "EUR",  # Euronext Amsterdam (Netherlands)
    ".BR": "EUR",  # Euronext Brussels (Belgium)
    ".L": "GBP",   # London Stock Exchange
    ".VX": "CHF",  # SIX Swiss Exchange
    ".OL": "NOK",  # Oslo Stock Exchange (Norway)
    ".ST": "SEK",  # Nasdaq Stockholm (Sweden)
    ".CO": "DKK",  # Nasdaq Copenhagen (Denmark)
    ".HE": "EUR",  # Euronext Helsinki (Finland)
    
    # Asian Exchanges
    ".T": "JPY",   # Tokyo Stock Exchange (Japan)
    ".HK": "HKD",  # Hong Kong Stock Exchange
    ".KL": "MYR",  # Bursa Malaysia
    ".SI": "SGD",  # Singapore Exchange
    ".BK": "THB",  # Stock Exchange of Thailand
    ".SS": "CNY",  # Shanghai Stock Exchange (China)
    ".SZ": "CNY",  # Shenzhen Stock Exchange (China)
    
    # Americas Exchanges
    ".TO": "CAD",  # Toronto Stock Exchange (Canada)
    ".SAO": "BRL", # B3 (São Paulo, Brazil)
    ".MX": "MXN",  # Mexican Stock Exchange
    
    # Other Exchanges
    ".JO": "ZAR",  # JSE (Johannesburg, South Africa)
}

# Exchange rate mapping (USD as base for simplicity)
# Note: In production, fetch real-time rates from an API
EXCHANGE_RATES = {
    "USD": 1.0,
    "INR": 83.0,
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.0,
    "CHF": 0.88,
    "CAD": 1.36,
    "AUD": 1.52,
    "SGD": 1.34,
    "HKD": 7.85,
    "CNY": 7.24,
    "BRL": 4.97,
    "MXN": 17.05,
    "ZAR": 18.50,
    "KRW": 1319.0,
    "SEK": 10.50,
    "NOK": 10.65,
    "DKK": 6.87,
    "PLN": 4.00,
    "THB": 35.50,
    "MYR": 4.70,
}


def detect_currency_from_ticker(ticker: str) -> str:
    """
    Detects the currency of a stock based on its ticker suffix.
    
    Args:
        ticker: Stock ticker (e.g., "AAPL", "RELIANCE.NS", "ASML.AS")
    
    Returns:
        Currency code (e.g., "USD", "INR", "EUR")
    """
    ticker = ticker.upper().strip()
    
    # Check for explicit suffix
    for suffix, currency in TICKER_CURRENCY_MAP.items():
        if suffix == "":
            continue
        if ticker.endswith(suffix):
            return currency
    
    # If no suffix found, try to fetch from yfinance
    try:
        stock = yf.Ticker(ticker)
        if hasattr(stock, 'info') and stock.info:
            currency = stock.info.get('currency', 'USD')
            return currency
    except:
        pass
    
    # Default to USD if unable to determine
    return "USD"


def get_currency_symbol(currency: str) -> str:
    """
    Gets the currency symbol for a given currency code.
    
    Args:
        currency: Currency code (e.g., "USD", "EUR")
    
    Returns:
        Currency symbol (e.g., "$", "€")
    """
    return CURRENCY_SYMBOLS.get(currency, currency)


def convert_price(price: float, from_currency: str, to_currency: str) -> float:
    """
    Converts a price from one currency to another.
    
    Args:
        price: Price to convert
        from_currency: Source currency code
        to_currency: Target currency code
    
    Returns:
        Converted price (rounded to 2 decimal places)
    """
    if from_currency == to_currency:
        return round(price, 2)
    
    from_rate = EXCHANGE_RATES.get(from_currency, 1.0)
    to_rate = EXCHANGE_RATES.get(to_currency, 1.0)
    
    # Convert to USD first, then to target currency
    price_in_usd = price / from_rate
    converted_price = price_in_usd * to_rate
    
    return round(converted_price, 2)


def get_currency_info(ticker: str) -> Tuple[str, str]:
    """
    Gets both the currency code and symbol for a ticker.
    
    Args:
        ticker: Stock ticker
    
    Returns:
        Tuple of (currency_code, currency_symbol)
    """
    currency = detect_currency_from_ticker(ticker)
    symbol = get_currency_symbol(currency)
    return currency, symbol


def format_price(price: float, currency: str) -> str:
    """
    Formats a price with the appropriate currency symbol.
    
    Args:
        price: Price value
        currency: Currency code
    
    Returns:
        Formatted price string (e.g., "$100.50", "₹8300.00")
    """
    symbol = get_currency_symbol(currency)
    return f"{symbol}{price:,.2f}"
