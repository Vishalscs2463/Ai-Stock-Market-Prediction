import yfinance as yf

# Test a set of tickers: Standard, New IPO, International/Suffix required
test_tickers = ["AAPL", "RDDT", "RELIANCE", "BTC-USD"]

for ticker in test_tickers:
    print(f"\n--- Ticker: {ticker} ---")
    stock = yf.Ticker(ticker)
    
    # Test 1mo
    hist_1mo = stock.history(period="1mo")
    print(f"1mo data: {'OK' if not hist_1mo.empty else 'EMPTY'}")
    
    # Test 5y
    hist_5y = stock.history(period="5y")
    print(f"5y data: {'OK' if not hist_5y.empty else 'EMPTY'}")
    
    if not hist_5y.empty:
        print(f"Rows in 5y: {len(hist_5y)}")
    else:
        # Test max
        hist_max = stock.history(period="max")
        print(f"Max data: {'OK' if not hist_max.empty else 'EMPTY'}")
        if not hist_max.empty:
            print(f"Rows in max: {len(hist_max)}")
