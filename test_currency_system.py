"""
Test script to verify the dynamic currency system works correctly.
Tests currency detection, symbol formatting, and price formatting for various tickers.
"""

from data_processing.currency_handler import (
    detect_currency_from_ticker,
    get_currency_symbol,
    format_price,
    get_currency_info
)

# Test cases for various international stocks
test_tickers = [
    # US Stocks
    ("AAPL", "USD", "$"),
    ("MSFT", "USD", "$"),
    ("GOOGL", "USD", "$"),
    
    # Indian Stocks
    ("RELIANCE.NS", "INR", "₹"),
    ("INFY.NS", "INR", "₹"),
    ("TCS.BO", "INR", "₹"),
    
    # European Stocks
    ("SAP.DE", "EUR", "€"),
    ("ASML.AS", "EUR", "€"),
    ("NESN.VX", "CHF", "Fr"),
    ("SHELL.L", "GBP", "£"),
    
    # Asian Stocks
    ("0001.HK", "HKD", "HK$"),
    ("6758.T", "JPY", "¥"),
    ("SINGTEL.SI", "SGD", "S$"),
]

print("=" * 80)
print("DYNAMIC CURRENCY SYSTEM TEST")
print("=" * 80)

for ticker, expected_currency, expected_symbol in test_tickers:
    currency = detect_currency_from_ticker(ticker)
    symbol = get_currency_symbol(currency)
    currency_info = get_currency_info(ticker)
    
    # Format a sample price
    sample_price = 100.50
    formatted = format_price(sample_price, currency)
    
    status = "✓" if (currency == expected_currency and symbol == expected_symbol) else "✗"
    
    print(f"\n{status} Ticker: {ticker:15} | Currency: {currency:4} | Symbol: {symbol:3} | Sample: {formatted}")
    
    if currency != expected_currency or symbol != expected_symbol:
        print(f"  Expected: Currency={expected_currency}, Symbol={expected_symbol}")

print("\n" + "=" * 80)
print("Test completed!")
print("=" * 80)
