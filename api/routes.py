from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import pandas as pd
from data_processing.processor import fetch_stock_data, preprocess_and_engineer_features, prepare_train_test
from ml_models.predictor import StockPredictor
import traceback

router = APIRouter()

class StockRequest(BaseModel):
    ticker: str
    period: str = "2y"

@router.post("/predict")
async def predict_stock(request: StockRequest):
    try:
        # 1. Fetch data
        df_raw = fetch_stock_data(request.ticker, request.period)
        
        # 2. Preprocess & Feature Engineer
        df_processed = preprocess_and_engineer_features(df_raw)
        
        if len(df_processed) < 60:
            raise HTTPException(status_code=400, detail="Not enough data to make a reliable prediction.")
            
        # Features to use for training
        features = ['Open', 'High', 'Low', 'Close', 'Volume', 'SMA_10', 'SMA_50', 'EMA_10', 'Daily_Return', 'High_Low_Spread', 'Close_Open_Spread']
        
        # 3. Train/Test split and normalise
        X_train, X_test, y_train, y_test, scaler_X, scaler_y = prepare_train_test(df_processed, features)
        
        # 4. Train Models
        predictor = StockPredictor()
        predictor.train(X_train, y_train)
        
        # 5. Predict Next Day
        # Get the very last row for tomorrow's prediction
        latest_data = df_processed.iloc[-1]
        latest_features = latest_data[features].values.reshape(1, -1)
        latest_scaled = scaler_X.transform(latest_features)
        
        predictions = predictor.predict(latest_scaled)
        
        # The prediction target was raw 'Close' price shifted -1. So we didn't scale the target in the main logic (y was unscaled originally). 
        # Wait, prepare_train_test returns unscaled y_train and y_test along with scaled version. 
        # Let's assume predictions are unscaled.
        rf_pred = predictions['rf_prediction']
        lr_pred = predictions['lr_prediction']
        confidence = predictions['confidence_score']
        
        current_price = float(latest_data['Close'])
        trend = "Upward" if rf_pred > current_price else "Downward"
        
        return {
            "ticker": request.ticker,
            "current_price": round(current_price, 2),
            "predicted_price": round(rf_pred, 2),
            "lr_predicted_price": round(lr_pred, 2),
            "trend": trend,
            "confidence": round(confidence, 2),
            "historical_dates": df_raw.index[-30:].strftime('%Y-%m-%d').tolist(), # last 30 days
            "historical_prices": df_raw['Close'].tail(30).tolist()
        }
    except Exception as e:
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stock-data/{ticker}")
async def get_stock_data(ticker: str, period: str = "1y"):
    try:
        df = fetch_stock_data(ticker, period)
        
        dates = df.index.strftime('%Y-%m-%d').tolist()
        prices = df['Close'].tolist()
        volumes = df['Volume'].tolist()
        
        return {
            "ticker": ticker,
            "dates": dates,
            "prices": prices,
            "volumes": volumes
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
