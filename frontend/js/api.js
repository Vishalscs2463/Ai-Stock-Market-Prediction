const API_BASE_URL = 'http://127.0.0.1:8000/api';

class StockAPI {
    static async getPrediction(ticker) {
        try {
            const response = await fetch(`${API_BASE_URL}/predict`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ ticker: ticker.toUpperCase(), period: '2y' })
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to fetch prediction');
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async getStockData(ticker, period = '1y') {
        try {
            const response = await fetch(`${API_BASE_URL}/stock-data/${ticker.toUpperCase()}?period=${period}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to fetch stock data');
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
}
