// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Use relative URLs when served by FastAPI (production & http://127.0.0.1:8000).
    // Fall back to local backend when opened via file:// or a separate local dev server.
    const isFileProtocol = window.location.protocol === 'file:';
    const isLocalDevFrontend =
        ['127.0.0.1', 'localhost'].includes(window.location.hostname) &&
        window.location.port !== '' &&
        window.location.port !== '8000';
    const API_BASE_URL = (isFileProtocol || isLocalDevFrontend)
        ? 'http://127.0.0.1:8000'
        : '';

    // ============ FINANCIAL GLOSSARY DATABASE ============
    const financialGlossary = [
        {
            term: 'Market Capitalization',
            definition: 'How much all the company shares are worth if you add them together, like counting all the toys in a toy box.',
            category: 'Valuation',
            abbrev: 'Market Cap'
        },
        {
            term: 'Price-to-Earnings Ratio',
            definition: 'A number that tells you how many dollars people pay for one dollar the company makes, like paying 10 candies for 1 cookie.',
            category: 'Valuation',
            abbrev: 'P/E Ratio'
        },
        {
            term: 'Earnings Per Share',
            definition: 'How much money the company makes for each share, like giving one slice of pizza to each friend.',
            category: 'Profitability',
            abbrev: 'EPS'
        },
        {
            term: 'Volume',
            definition: 'How many shares people are buying and selling today, like how many ice creams are sold at the stand.',
            category: 'Trading',
            abbrev: 'Volume'
        },
        {
            term: 'Beta',
            definition: 'Tells how wiggly a stock is compared to the whole market, like how jumpy a rabbit is in a rabbit race.',
            category: 'Risk',
            abbrev: 'Beta'
        },
        {
            term: 'Dividend Yield',
            definition: 'A small reward the company gives you for owning stock, like getting a sticker every few weeks.',
            category: 'Income',
            abbrev: 'Dividend Yield'
        },
        {
            term: 'Revenue',
            definition: 'Money the company gets from selling things, like cash from a lemonade stand.',
            category: 'Financial',
            abbrev: 'Revenue'
        },
        {
            term: 'Net Income',
            definition: 'The leftover money after paying all bills, like what you keep after buying all the snacks.',
            category: 'Profitability',
            abbrev: 'Net Income'
        },
        {
            term: 'Bullish',
            definition: 'When people feel happy and think prices will go up, like cheering for a team win.',
            category: 'Sentiment',
            abbrev: 'Bullish'
        },
        {
            term: 'Bearish',
            definition: 'When people feel worried and think prices will drop, like expecting rain at a picnic.',
            category: 'Sentiment',
            abbrev: 'Bearish'
        },
        {
            term: 'Momentum',
            definition: 'How fast the stock is moving in one direction, like a car going quickly down a hill.',
            category: 'Technical',
            abbrev: 'Momentum'
        },
        {
            term: 'Volatility',
            definition: 'How much the price jumps around, like a ball that bounces very high and low.',
            category: 'Risk',
            abbrev: 'Volatility'
        },
        {
            term: 'Dividend',
            definition: 'A little part of profit the company shares with owners, like getting a cookie from a batch you helped bake.',
            category: 'Income',
            abbrev: 'Dividend'
        },
        {
            term: 'Shares Outstanding',
            definition: 'How many pieces the company is split into, like slices of a pie.',
            category: 'Structure',
            abbrev: 'Shares Outstanding'
        },
        {
            term: 'Trading Volume',
            definition: 'How many trades happened in a day, like how many times people traded cards at school.',
            category: 'Trading',
            abbrev: 'Volume'
        },
        {
            term: 'Price Range',
            definition: 'The highest and lowest a stock went recently, like the tallest and shortest jumps in a game.',
            category: 'Technical',
            abbrev: 'Price Range'
        },
        {
            term: 'Analysts\' Rating',
            definition: 'Experts say if a stock is good or not, like a teacher telling if your drawing is excellent or needs practice.',
            category: 'Analyst Data',
            abbrev: 'Analysts'
        },
        {
            term: 'Price Target',
            definition: 'What experts guess the price could be in the future, like predicting your height next year.',
            category: 'Analyst Data',
            abbrev: 'Price Target'
        },
        {
            term: 'Earnings Date',
            definition: 'The day the company tells how much money it made, like report card day for a company.',
            category: 'Events',
            abbrev: 'Earnings Date'
        },
        {
            term: 'Ex-Dividend Date',
            definition: 'The last day to own shares and still get the reward, like the last day to sign up for a party favor.',
            category: 'Income',
            abbrev: 'Ex-Div Date'
        },
        {
            term: 'Forward P/E',
            definition: 'A guess of future value compared to what it might earn later, like planning your snack budget next week.',
            category: 'Valuation',
            abbrev: 'Forward P/E'
        },
        {
            term: 'Return on Equity',
            definition: 'How good the company is at making money from owner money, like how much cake you bake from one bag of flour.',
            category: 'Profitability',
            abbrev: 'ROE'
        },
        {
            term: 'Debt-to-Equity Ratio',
            definition: 'How much the company owes vs what it owns, like borrowing toys vs your own toy box.',
            category: 'Financial Health',
            abbrev: 'D/E Ratio'
        },
        {
            term: 'Moving Average',
            definition: 'The average price over some days, like averaging how many candies you get each day this week.',
            category: 'Technical',
            abbrev: '50MA / 200MA'
        },
        {
            term: 'Support Level',
            definition: 'A price where stock often stops going down and turns up, like a floor that keeps you from falling through.',
            category: 'Technical',
            abbrev: 'Support'
        },
        {
            term: 'Resistance Level',
            definition: 'A price where stock often stops going up and turns down, like a ceiling that blocks you from reaching higher.',
            category: 'Technical',
            abbrev: 'Resistance'
        },
        {
            term: 'Liquidity',
            definition: 'How easy it is to buy or sell stock quickly, like how fast you can trade cards with friends.',
            category: 'Trading',
            abbrev: 'Liquidity'
        },
        {
            term: 'Market Sentiment',
            definition: 'How the crowd feels about the market, happy or worried, like the mood at recess.',
            category: 'Sentiment',
            abbrev: 'Sentiment'
        },
        {
            term: 'Short Interest',
            definition: 'How many people are betting a stock will go down, like betting your friend will lose a race.',
            category: 'Trading',
            abbrev: 'Short Interest'
        },
        {
            term: 'Institution Ownership',
            definition: 'How much big companies own in the stock, like how much of a cake a bakery owns.',
            category: 'Ownership',
            abbrev: 'Inst. Own'
        }
    ];

    // ============ GLOSSARY RENDERING ============
    function renderGlossary(filter = '') {
        const container = document.getElementById('glossaryContainer');
        container.innerHTML = '';
        
        const filtered = filter.toLowerCase() === '' 
            ? financialGlossary 
            : financialGlossary.filter(item => 
                item.term.toLowerCase().includes(filter.toLowerCase()) ||
                item.definition.toLowerCase().includes(filter.toLowerCase()) ||
                item.category.toLowerCase().includes(filter.toLowerCase())
            );
        
        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="glossary-card no-results">
                    <div class="glossary-card-content">
                        <div class="glossary-definition">No financial terms found matching "${filter}"</div>
                    </div>
                </div>
            `;
            return;
        }
        
        filtered.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'glossary-card';
            card.style.animationDelay = `${index * 0.05}s`;
            card.innerHTML = `
                <div class="glossary-card-content">
                    <div class="glossary-term">${item.term}</div>
                    <div class="glossary-definition">${item.definition}</div>
                    <div class="glossary-category">${item.category}</div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Glossary search functionality
    const glossarySearch = document.getElementById('glossarySearch');
    if (glossarySearch) {
        glossarySearch.addEventListener('input', (e) => {
            renderGlossary(e.target.value);
        });
    }

    // Initialize glossary
    renderGlossary();

    // ============ MARKET INDICES DATA & RENDERING ============
    const marketIndices = [
        { name: 'S&P 500', symbol: '^GSPC', value: 5362.48, change: -0.10 },
        { name: 'Nasdaq 100', symbol: '^NDX', value: 18456.23, change: -0.02 },
        { name: 'Dow Jones', symbol: '^DJI', value: 42359.14, change: -0.23 },
        { name: 'Russell 2000', symbol: '^RUT', value: 2048.92, change: -0.05 }
    ];

    const trendingData = [
        { ticker: 'NVDA', change: 2.89, rank: 1 },
        { ticker: 'TSLA', change: 1.45, rank: 2 },
        { ticker: 'MSFT', change: 0.95, rank: 3 },
        { ticker: 'AAPL', change: 0.39, rank: 4 },
        { ticker: 'AMZN', change: 2.16, rank: 5 }
    ];

    function renderMarketIndices() {
        const grid = document.getElementById('indicesGrid');
        if (!grid) return;

        grid.innerHTML = marketIndices.map((index, idx) => `
            <div class="index-card" style="animation-delay: ${idx * 0.1}s;">
                <div class="index-name">${index.name}</div>
                <div class="index-value">${index.value.toLocaleString()}</div>
                <div class="index-change ${index.change < 0 ? 'negative' : 'positive'}">
                    <span>${index.change < 0 ? '▼' : '▲'}</span>
                    <span>${Math.abs(index.change).toFixed(2)}%</span>
                </div>
                <svg class="index-chart" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <polyline points="0,${50 - (index.change > 0 ? 10 : 30)} 25,${50 - (index.change > 0 ? 15 : 25)} 50,${50 - (index.change > 0 ? 8 : 35)} 75,${50 - (index.change > 0 ? 20 : 22)} 100,${50 - (index.change > 0 ? 5 : 40)}" 
                        fill="none" stroke="${index.change < 0 ? '#ef4444' : '#10b981'}" stroke-width="2"/>
                </svg>
            </div>
        `).join('');
    }

    function renderTrendingStocks() {
        const container = document.getElementById('trendingStocks');
        if (!container) return;

        container.innerHTML = trendingData.map((stock, idx) => `
            <div class="trending-item" style="animation-delay: ${idx * 0.1}s;" onclick="window.analyzeStock('${stock.ticker}')">
                <div class="trending-rank">#${stock.rank}</div>
                <div class="trending-ticker">${stock.ticker}</div>
                <div class="trending-change ${stock.change < 0 ? 'negative' : 'positive'}">
                    ${stock.change < 0 ? '▼' : '▲'} ${Math.abs(stock.change).toFixed(2)}%
                </div>
            </div>
        `).join('');
    }

    function updateMarketSummary() {
        const bestPerformer = trendingData.reduce((prev, current) => 
            (prev.change > current.change) ? prev : current
        );
        const mostVolatile = trendingData[0];

        const statusEl = document.getElementById('marketStatus');
        const bestEl = document.getElementById('bestPerformer');
        const volatileEl = document.getElementById('mostVolatile');

        if (statusEl) statusEl.textContent = 'Mixed Sentiment';
        if (bestEl) bestEl.textContent = `${bestPerformer.ticker} +${bestPerformer.change.toFixed(2)}%`;
        if (volatileEl) volatileEl.textContent = mostVolatile.ticker;
    }

    // Initialize market overview
    renderMarketIndices();
    renderTrendingStocks();
    updateMarketSummary();

    // ============ DETAILED METRICS POPULATION ============
    function populateDetailedMetrics(data = {}, insights = {}) {
        const tbody = document.getElementById('detailedMetricsBody');
        if (!tbody) return;

        const stats = insights.statistics || {};
        const dividend = insights.dividends || {};

        // Build metrics data
        const metricsData = [
            {
                label: 'Market Capitalization',
                abbreviation: 'Market Cap',
                value: stats.marketCap ? formatLargeNumber(stats.marketCap) : 'N/A',
                isPositive: null
            },
            {
                label: '52-Week High',
                abbreviation: '52W High',
                value: stats['52WeekHigh'] ? `$${stats['52WeekHigh'].toFixed(2)}` : 'N/A',
                isPositive: null
            },
            {
                label: '52-Week Low',
                abbreviation: '52W Low',
                value: stats['52WeekLow'] ? `$${stats['52WeekLow'].toFixed(2)}` : 'N/A',
                isPositive: null
            },
            {
                label: 'Trading Volume',
                abbreviation: 'Volume',
                value: stats.volume ? stats.volume.toLocaleString() : 'N/A',
                isPositive: null
            },
            {
                label: 'Average Volume',
                abbreviation: 'Avg Volume',
                value: stats.averageVolume ? stats.averageVolume.toLocaleString() : 'N/A',
                isPositive: null
            },
            {
                label: 'PE Ratio',
                abbreviation: 'P/E Ratio',
                value: stats.trailingPE ? stats.trailingPE.toFixed(2) : (stats.forwardPE ? stats.forwardPE.toFixed(2) : 'N/A'),
                isPositive: null
            },
            {
                label: 'Earnings Per Share (EPS)',
                abbreviation: 'EPS',
                value: data.current_price ? `${data.currency_symbol || '$'}${(data.current_price / (stats.trailingPE || 1)).toFixed(2)}` : 'N/A',
                isPositive: null
            },
            {
                label: 'Dividend Yield',
                abbreviation: 'Div Yield',
                value: dividend.dividendYield !== null && dividend.dividendYield !== undefined ? `${Number(dividend.dividendYield).toFixed(2)}%` : 'N/A',
                isPositive: null
            },
            {
                label: 'Beta (Volatility)',
                abbreviation: 'Beta',
                value: stats.beta ? stats.beta.toFixed(2) : 'N/A',
                isPositive: null
            },
            {
                label: 'Short Ratio',
                abbreviation: 'Short Ratio',
                value: stats.shortRatio ? stats.shortRatio.toFixed(2) : 'N/A',
                isPositive: null
            },
            {
                label: 'Debt/Equity',
                abbreviation: 'D/E Ratio',
                value: stats.debtToEquity ? stats.debtToEquity.toFixed(2) : 'N/A',
                isPositive: null
            },
            {
                label: 'Current Price',
                abbreviation: 'Price',
                value: data.current_price_formatted || 'N/A',
                isPositive: null
            },
            {
                label: 'Analyst Target Price',
                abbreviation: 'Price Target',
                value: stats['52WeekHigh'] ? `$${stats['52WeekHigh'].toFixed(2)}` : 'N/A',
                isPositive: stats['52WeekHigh'] && data.current_price ? stats['52WeekHigh'] > data.current_price : false
            }
        ];

        tbody.innerHTML = metricsData.map(metric => `
            <tr>
                <td>
                    <span class="definition-tooltip">
                        ${metric.label}
                        <span class="tooltip-text">${metric.abbreviation}: ${getDefinitionFor(metric.abbreviation)}</span>
                    </span>
                </td>
                <td class="metric-value ${metric.isPositive === true ? 'metric-up' : metric.isPositive === false ? 'metric-down' : 'metric-neutral'}">
                    ${metric.value}
                </td>
            </tr>
        `).join('');
    }

    function populateStockInsights(insights, prediction) {
        const snapshotEls = [
            document.getElementById('companySnapshot'),
            document.getElementById('companySnapshotBottom')
        ].filter(Boolean);
        const analystEls = [
            document.getElementById('analystForecast'),
            document.getElementById('analystForecastBottom')
        ].filter(Boolean);
        const dividendEls = [
            document.getElementById('dividendDetails'),
            document.getElementById('dividendDetailsBottom')
        ].filter(Boolean);

        if (!snapshotEls.length && !analystEls.length && !dividendEls.length) return;

        const profile = insights.profile || {};
        const stats = insights.statistics || {};
        const dividend = insights.dividends || {};
        const rec = insights.recommendations || {};
        const cashflow = (insights.financials && insights.financials.cashflow) || {};
        const calendar = insights.calendar || {};
        const currencySymbol = prediction.currency_symbol || '$';

        const formatVal = (value, suffix = '') => {
            if (value === null || value === undefined || value === 'N/A') return 'N/A';
            if (typeof value === 'number') {
                const sign = value < 0 ? '-' : '';
                const abs = Math.abs(value);
                if (abs >= 1e12) return `${sign}${(abs / 1e12).toFixed(2)}T${suffix}`;
                if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(2)}B${suffix}`;
                if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(2)}M${suffix}`;
                return value.toLocaleString() + suffix;
            }
            return String(value) + suffix;
        };

        const formatDate = (value) => {
            if (value === null || value === undefined || value === 'N/A') return 'N/A';
            if (typeof value === 'number' && value > 1e8) {
                return new Date(value * 1000).toISOString().split('T')[0];
            }
            return String(value);
        };

        const toNum = (v) => {
            const n = Number(v);
            return Number.isFinite(n) ? n : 0;
        };

        // Build analyst recommendation summary (supports both legacy toGrade/fromGrade and newer counts)
        let latestRecText = rec.toGrade || 'N/A';
        let ratingBreakdownText = rec.fromGrade || 'N/A';
        let ratingBreakdownLabel = 'From Grade';
        if (!rec.toGrade && ('strongBuy' in rec || 'buy' in rec || 'hold' in rec || 'sell' in rec || 'strongSell' in rec)) {
            const sb = toNum(rec.strongBuy);
            const b = toNum(rec.buy);
            const h = toNum(rec.hold);
            const s = toNum(rec.sell);
            const ss = toNum(rec.strongSell);
            const total = sb + b + h + s + ss;
            if (total > 0) {
                const score = (sb * 2 + b * 1 - s * 1 - ss * 2) / total;
                if (score >= 1.25) latestRecText = 'Strong Buy';
                else if (score >= 0.4) latestRecText = 'Buy';
                else if (score <= -1.25) latestRecText = 'Strong Sell';
                else if (score <= -0.4) latestRecText = 'Sell';
                else latestRecText = 'Hold';
                ratingBreakdownLabel = 'Analyst Breakdown';
                ratingBreakdownText = `SB:${sb} · B:${b} · H:${h} · S:${s} · SS:${ss}`;
            }
        }

        const snapshotHtml = `
            <div class="insight-row"><span class="insight-label">Company</span><span class="insight-value">${profile.name || insights.ticker}</span></div>
            <div class="insight-row"><span class="insight-label">Exchange</span><span class="insight-value">${profile.exchange || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Sector</span><span class="insight-value">${profile.sector || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Industry</span><span class="insight-value">${profile.industry || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Country</span><span class="insight-value">${profile.country || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Employees</span><span class="insight-value">${typeof profile.fullTimeEmployees === 'number' ? profile.fullTimeEmployees.toLocaleString() : (profile.fullTimeEmployees || 'N/A')}</span></div>
        `;

        const analystHtml = `
            <div class="insight-row"><span class="insight-label">Latest Recommendation</span><span class="insight-value">${latestRecText}</span></div>
            <div class="insight-row"><span class="insight-label">${ratingBreakdownLabel}</span><span class="insight-value">${ratingBreakdownText}</span></div>
            <div class="insight-row"><span class="insight-label">52W High</span><span class="insight-value">${stats['52WeekHigh'] !== null && stats['52WeekHigh'] !== undefined ? currencySymbol + Number(stats['52WeekHigh']).toFixed(2) : 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Current Price</span><span class="insight-value">${prediction.current_price_formatted || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Predicted Price</span><span class="insight-value">${prediction.predicted_price_formatted || 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Trend</span><span class="insight-value">${prediction.trend || 'N/A'}</span></div>
        `;

        const divYieldText = (dividend.dividendYield !== null && dividend.dividendYield !== undefined)
            ? `${Number(dividend.dividendYield).toFixed(2)}%`
            : 'N/A';
        const exDivRaw = dividend.exDividendDate || calendar['Ex-Dividend Date'];
        const freeCashFlow = cashflow['Free Cash Flow'];
        const cashDividendsPaid = cashflow['Cash Dividends Paid'];

        const formatCurrencyVal = (value) => {
            if (value === null || value === undefined || !Number.isFinite(Number(value))) return 'N/A';
            const num = Number(value);
            return `${num < 0 ? '-' : ''}${currencySymbol}${formatVal(Math.abs(num))}`;
        };

        const dividendHtml = `
            <div class="insight-row"><span class="insight-label">Div Yield</span><span class="insight-value">${divYieldText}</span></div>
            <div class="insight-row"><span class="insight-label">Div Rate</span><span class="insight-value">${dividend.dividendRate !== null && dividend.dividendRate !== undefined ? currencySymbol + Number(dividend.dividendRate).toFixed(2) : 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Payout Ratio</span><span class="insight-value">${dividend.payoutRatio !== null && dividend.payoutRatio !== undefined ? (Number(dividend.payoutRatio) * 100).toFixed(2) + '%' : 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Ex-Dividend</span><span class="insight-value">${formatDate(exDivRaw)}</span></div>
            <div class="insight-row"><span class="insight-label">Last Dividend</span><span class="insight-value">${dividend.lastDividendValue !== null && dividend.lastDividendValue !== undefined ? currencySymbol + Number(dividend.lastDividendValue).toFixed(2) : 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Free Cash Flow</span><span class="insight-value">${freeCashFlow !== undefined ? formatCurrencyVal(freeCashFlow) : 'N/A'}</span></div>
            <div class="insight-row"><span class="insight-label">Dividends Paid</span><span class="insight-value">${cashDividendsPaid !== undefined ? formatCurrencyVal(cashDividendsPaid) : 'N/A'}</span></div>
        `;

        snapshotEls.forEach(el => { el.innerHTML = snapshotHtml; });
        analystEls.forEach(el => { el.innerHTML = analystHtml; });
        dividendEls.forEach(el => { el.innerHTML = dividendHtml; });
    }

    // Helper function to format large numbers
    function formatLargeNumber(num) {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        return num.toLocaleString();
    }

    // Helper function to get definition
    function getDefinitionFor(term) {
        const item = financialGlossary.find(g => 
            g.abbrev.toLowerCase() === term.toLowerCase() ||
            g.term.toLowerCase() === term.toLowerCase()
        );
        return item ? item.definition : 'Definition not available';
    }

    // ============ POPULAR STOCKS DATABASE ============
    const popularStocks = [
        // US/NASDAQ Stocks (Yahoo codes)
        { ticker: 'AAPL', name: 'Apple Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'MSFT', name: 'Microsoft Corporation', region: 'us', flag: '🇺🇸' },
        { ticker: 'GOOGL', name: 'Alphabet Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'AMZN', name: 'Amazon.com, Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'TSLA', name: 'Tesla, Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'NVDA', name: 'NVIDIA Corporation', region: 'us', flag: '🇺🇸' },
        { ticker: 'META', name: 'Meta Platforms, Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'NFLX', name: 'Netflix, Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'SHOP', name: 'Shopify Inc.', region: 'us', flag: '🇺🇸' },
        { ticker: 'PYPL', name: 'PayPal Holdings, Inc.', region: 'us', flag: '🇺🇸' },

        // India (.NS for NSE)
        { ticker: 'RELIANCE.NS', name: 'Reliance Industries Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'TCS.NS', name: 'Tata Consultancy Services Ltd.', region: 'india', flag: '🇮🇳' },
        { ticker: 'INFY.NS', name: 'Infosys Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'HDFCBANK.NS', name: 'HDFC Bank Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'ICICIBANK.NS', name: 'ICICI Bank Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'WIPRO.NS', name: 'Wipro Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'HINDUNILVR.NS', name: 'Hindustan Unilever Limited', region: 'india', flag: '🇮🇳' },
        { ticker: 'MARUTI.NS', name: 'Maruti Suzuki India Ltd.', region: 'india', flag: '🇮🇳' },
        { ticker: 'ADANIGREEN.NS', name: 'Adani Green Energy Ltd.', region: 'india', flag: '🇮🇳' },
        { ticker: 'BAJAJFINSV.NS', name: 'Bajaj Finserv Ltd.', region: 'india', flag: '🇮🇳' },

        // Europe (Yahoo local exch codes)
        { ticker: 'SAP.DE', name: 'SAP SE', region: 'europe', flag: '🇩🇪' },
        { ticker: 'ASML.AS', name: 'ASML Holding NV', region: 'europe', flag: '🇳🇱' },
        { ticker: 'NOVO-B.CO', name: 'Novo Nordisk A/S', region: 'europe', flag: '🇩🇰' },
        { ticker: 'NOKIA.HE', name: 'Nokia Oyj', region: 'europe', flag: '🇫🇮' },
        { ticker: 'BMW.DE', name: 'BMW AG', region: 'europe', flag: '🇩🇪' },
        { ticker: 'SIE.DE', name: 'Siemens AG', region: 'europe', flag: '🇩🇪' },
        { ticker: 'BN.PA', name: 'Danone SA', region: 'europe', flag: '🇫🇷' },
        { ticker: 'NESN.SW', name: 'Nestlé SA', region: 'europe', flag: '🇨🇭' },
        { ticker: 'VOW3.DE', name: 'Volkswagen AG', region: 'europe', flag: '🇩🇪' },
        { ticker: 'ULVR.L', name: 'Unilever PLC', region: 'europe', flag: '🇬🇧' },

        // Asia-Pacific (Yahoo local/exchange codes)
        { ticker: 'TSM', name: 'Taiwan Semiconductor Manufacturing Co., Ltd.', region: 'asia', flag: '🇹🇼' },
        { ticker: 'BABA', name: 'Alibaba Group Holding Limited', region: 'asia', flag: '🇨🇳' },
        { ticker: 'JD', name: 'JD.com, Inc.', region: 'asia', flag: '🇨🇳' },
        { ticker: 'NIO', name: 'NIO Inc.', region: 'asia', flag: '🇨🇳' },
        { ticker: 'PDD', name: 'PDD Holdings Inc.', region: 'asia', flag: '🇨🇳' },
        { ticker: '0700.HK', name: 'Tencent Holdings Ltd.', region: 'asia', flag: '🇭🇰' },
        { ticker: '005930.KS', name: 'Samsung Electronics Co., Ltd.', region: 'asia', flag: '🇰🇷' },
        { ticker: '7974.T', name: 'Nintendo Co., Ltd.', region: 'asia', flag: '🇯🇵' },
        { ticker: '9983.T', name: 'Fast Retailing Co., Ltd.', region: 'asia', flag: '🇯🇵' },
        { ticker: 'D05.SI', name: 'DBS Group Holdings Ltd.', region: 'asia', flag: '🇸🇬' },
    ];

    // ============ STOCK CARD RENDERING ============
    function renderStocks(filter = 'all') {
        const grid = document.getElementById('popularStocksGrid');
        grid.innerHTML = '';
        
        const filtered = filter === 'all' ? popularStocks : popularStocks.filter(s => s.region === filter);
        
        filtered.forEach((stock, index) => {
            const card = document.createElement('div');
            card.className = 'stock-card';
            card.style.animationDelay = `${index * 0.05}s`;
            card.innerHTML = `
                <div class="stock-card-flag">${stock.flag}</div>
                <div class="stock-card-ticker">${stock.ticker}</div>
                <div class="stock-card-name">${stock.name}</div>
                <div class="stock-card-region">${stock.region.toUpperCase()}</div>
                <button class="stock-card-btn" onclick="window.analyzeStock('${stock.ticker}')">Analyze 📈</button>
            `;
            grid.appendChild(card);
        });
    }

    // Make analyzeStock globally available
    window.analyzeStock = (ticker) => {
        tickerInput.value = ticker;
        tickerInput.focus();
        // Scroll to dashboard
        document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('dashboard').classList.add('active');
        // Simulate button click after small delay
        setTimeout(() => predictBtn.click(), 500);
    };

    // ============ STOCK FILTERING ============
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const region = btn.dataset.region;
            renderStocks(region);
        });
    });

    // ============ SECTION NAVIGATION ============
    const navLinks = document.querySelectorAll('nav .nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link and corresponding section
            link.classList.add('active');
            document.getElementById(targetId)?.classList.add('active');
        });
    });

    // ============ WATCHLIST MANAGEMENT ============
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    
    function saveWatchlist() {
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
    }
    
    function addToWatchlist(ticker, data) {
        if (!watchlist.find(item => item.ticker === ticker)) {
            watchlist.push({
                ticker: ticker,
                price: data.current_price,
                trend: data.trend,
                sentiment: data.sentiment,
                timestamp: new Date().toISOString()
            });
            saveWatchlist();
            updateWatchlistUI();
            alert(`${ticker} added to watchlist!`);
        } else {
            alert(`${ticker} is already in your watchlist.`);
        }
    }
    
    function removeFromWatchlist(ticker) {
        watchlist = watchlist.filter(item => item.ticker !== ticker);
        saveWatchlist();
        updateWatchlistUI();
    }
    
    function updateWatchlistUI() {
        const container = document.getElementById('watchlistContainer');
        const empty = document.getElementById('watchlistEmpty');
        
        if (watchlist.length === 0) {
            container.classList.add('hidden');
            empty.classList.remove('hidden');
            return;
        }
        
        container.classList.remove('hidden');
        empty.classList.add('hidden');
        
        container.innerHTML = watchlist.map((item, index) => `
            <div class="watchlist-item" style="animation-delay: ${index * 0.1}s;">
                <button class="watchlist-item-remove" onclick="window.removeStock('${item.ticker}')">Remove</button>
                <div class="watchlist-item-ticker">${item.ticker}</div>
                <div class="watchlist-item-price">$${item.price?.toFixed(2) || 'N/A'}</div>
                <div class="watchlist-item-stats">
                    <span>Trend: ${item.trend || 'N/A'}</span>
                    <span class="sentiment-badge ${item.sentiment?.toLowerCase() || 'neutral'}">${item.sentiment || 'Neutral'}</span>
                </div>
            </div>
        `).join('');
    }
    
    // Make removeStock available globally
    window.removeStock = (ticker) => {
        if (confirm(`Remove ${ticker} from watchlist?`)) {
            removeFromWatchlist(ticker);
        }
    };
    
    // ============ DASHBOARD / PREDICTION ============
    const predictBtn = document.getElementById('predictBtn');
    const tickerInput = document.getElementById('tickerInput');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const dashboard = document.getElementById('resultsDashboard');
    const addToWatchlistBtn = document.getElementById('addToWatchlistBtn');
    const dashboardSection = document.getElementById('dashboard');
    
    let currentTickerData = null;
    let priceChart = null;

    predictBtn.addEventListener('click', async () => {
        const ticker = tickerInput.value.trim().toUpperCase();
        if (!ticker) {
            alert("Please enter a valid stock ticker symbol.");
            return;
        }

        // Show loading state, hide market overview
        const marketOverview = document.getElementById('marketOverview');
        if (marketOverview) marketOverview.classList.add('hidden');
        dashboard.classList.add('hidden');
        loadingIndicator.classList.remove('hidden');

        try {
            // Fetch prediction, historical data and detailed insights in parallel
            const encodedTicker = encodeURIComponent(ticker);
            const [predictionRes, historyRes, insightsRes] = await Promise.all([
                fetch(`${API_BASE_URL}/predict?ticker=${encodedTicker}`),
                fetch(`${API_BASE_URL}/stock-data?ticker=${encodedTicker}`),
                fetch(`${API_BASE_URL}/stock-insights?ticker=${encodedTicker}`)
            ]);

            const prediction = await predictionRes.json();
            const history = await historyRes.json();
            const insights = await insightsRes.json();

            if (!predictionRes.ok) throw new Error(prediction.detail || 'Prediction failed');
            if (!historyRes.ok) throw new Error(history.detail || 'Data fetch failed');
            if (!insightsRes.ok) throw new Error(insights.detail || 'Insights fetch failed');

            currentTickerData = prediction;
            
            // Update UI with Metrics
            updateMetrics(prediction);

            // Populate additional insights and detailed metric table
            populateStockInsights(insights, prediction);
            populateDetailedMetrics(prediction, insights);
            
            // Render Charts
            renderChart(history, prediction.predicted_price);

            // Hide loading, show dashboard
            loadingIndicator.classList.add('hidden');
            dashboard.classList.remove('hidden');

        } catch (error) {
            alert(`Error: ${error.message}`);
            loadingIndicator.classList.add('hidden');
        }
    });

    addToWatchlistBtn.addEventListener('click', () => {
        const ticker = tickerInput.value.trim().toUpperCase();
        if (currentTickerData && ticker) {
            addToWatchlist(ticker, currentTickerData);
        }
    });

    function updateMetrics(data) {
        const currencySymbol = data.currency_symbol || '$';
        const currentPriceVal = document.getElementById('currentPriceVal');
        const predictedPriceVal = document.getElementById('predictedPriceVal');
        const trendVal = document.getElementById('trendVal');
        const confidenceVal = document.getElementById('confidenceVal');
        
        currentPriceVal.textContent = data.current_price_formatted || `${currencySymbol}${data.current_price.toFixed(2)}`;
        predictedPriceVal.textContent = data.predicted_price_formatted || `${currencySymbol}${data.predicted_price.toFixed(2)}`;
        
        trendVal.textContent = data.trend;
        trendVal.className = 'value trend ' + (data.trend === 'Upward' ? 'up' : 'down');
        
        confidenceVal.textContent = `${data.confidence.toFixed(1)}%`;
        
        // Update Sentiment
        const sentimentVal = document.getElementById('sentimentVal');
        const headlineVal = document.getElementById('headlineVal');
        if (sentimentVal) {
            sentimentVal.textContent = `${data.sentiment} (${data.sentiment_score > 0 ? '+' : ''}${data.sentiment_score}%)`;
            sentimentVal.className = 'value sentiment ' + data.sentiment.toLowerCase();
        }
        if (headlineVal) {
            if (data.link && data.link !== "#") {
                headlineVal.innerHTML = `<a href="${data.link}" target="_blank" title="${data.headline}">${data.headline}</a>`;
            } else {
                headlineVal.textContent = data.headline;
            }
        }
        
        const explanationVal = document.getElementById('explanationVal');
        if (explanationVal) {
            let advice = '';
            const trendText = data.trend || '';
            const confidenceScore = data.confidence || 0;

            if (trendText === 'Upward' && confidenceScore >= 70) {
                advice = 'Trend is positive with good confidence. Consider the stock for further research and a potential buy if it fits your risk profile.';
            } else if (trendText === 'Upward') {
                advice = 'Trend is positive but confidence is moderate. Do additional research before deciding.';
            } else if (trendText === 'Downward' && confidenceScore >= 70) {
                advice = 'Trend is negative with strong confidence. This might be a cautious wait or sell candidate.';
            } else if (trendText === 'Downward') {
                advice = 'Trend is negative. Either wait for signs of reversal or evaluate risk carefully.';
            } else {
                advice = 'Trend unclear. Please consider multiple factors before taking action.';
            }

            // Append original model insight if available
            if (data.explanation) {
                advice += ' ' + data.explanation;
            }

            explanationVal.textContent = advice;
        }

        // Populate detailed metrics table
        populateDetailedMetrics(data);
    }

    function renderChart(history, predictedPrice) {
        const ctx = document.getElementById('priceChart').getContext('2d');
        
        if (priceChart) {
            priceChart.destroy();
        }

        const dates = history.dates;
        const prices = history.prices;
        
        // Add one more day for the prediction
        const lastDate = new Date(dates[dates.length - 1]);
        lastDate.setDate(lastDate.getDate() + 1);
        const nextDateStr = lastDate.toISOString().split('T')[0];
        
        const chartDates = [...dates, nextDateStr];
        
        // The historical prices array will have a null at the end where the prediction goes
        const histData = [...prices, null];
        
        // The prediction array will mostly be nulls, except the last two points (to connect the line)
        const predData = new Array(prices.length + 1).fill(null);
        predData[prices.length - 1] = prices[prices.length - 1];
        predData[prices.length] = predictedPrice;

        priceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartDates,
                datasets: [
                    {
                        label: 'Historical Price',
                        data: histData,
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 2,
                        tension: 0.1,
                        fill: true
                    },
                    {
                        label: 'Predicted Price',
                        data: predData,
                        borderColor: '#10b981',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        tension: 0.1,
                        pointBackgroundColor: '#10b981',
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8' }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8' }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    // ============ NEWS & SENTIMENT ============
    const newsBtn = document.getElementById('newsBtn');
    const newsTickerInput = document.getElementById('newsTickerInput');
    const newsLoading = document.getElementById('newsLoading');
    const newsEmpty = document.getElementById('newsEmpty');
    const newsResults = document.getElementById('newsResults');
    const newsSummary = document.getElementById('newsSummary');
    const newsArticlesList = document.getElementById('newsArticlesList');

    newsBtn.addEventListener('click', async () => {
        const ticker = newsTickerInput.value.trim().toUpperCase();
        if (!ticker) {
            alert("Please enter a valid stock ticker symbol.");
            return;
        }

        // Show loading state
        newsEmpty.classList.add('hidden');
        newsResults.classList.add('hidden');
        newsLoading.classList.remove('hidden');

        try {
            const newsRes = await fetch(`${API_BASE_URL}/news?ticker=${encodeURIComponent(ticker)}`);
            const newsData = await newsRes.json();

            if (!newsRes.ok) throw new Error(newsData.detail || 'Failed to fetch news');

            displayNewsResults(newsData);

            // Hide loading, show results
            newsLoading.classList.add('hidden');
            newsResults.classList.remove('hidden');

        } catch (error) {
            alert(`Error: ${error.message}`);
            newsLoading.classList.add('hidden');
        }
    });

    function displayNewsResults(data) {
        // Display summary
        newsSummary.innerHTML = `
            <h3>${data.ticker} - News Sentiment Analysis</h3>
            <div class="news-summary-stat">
                <div class="news-summary-stat-label">Overall Sentiment:</div>
                <div class="sentiment-badge ${data.overall_sentiment.toLowerCase()}">
                    ${data.overall_sentiment} (${data.overall_score > 0 ? '+' : ''}${data.overall_score}%)
                </div>
            </div>
            <div class="news-summary-stat">
                <div class="news-summary-stat-label">Articles Found:</div>
                <div class="news-summary-stat-value">${data.articles.length}</div>
            </div>
        `;

        // Display articles
        if (data.articles.length === 0) {
            newsArticlesList.innerHTML = '<p style="color: #94a3b8; text-align: center;">No news articles found for this ticker.</p>';
            return;
        }

        newsArticlesList.innerHTML = data.articles.map((article, index) => `
            <div class="news-article" style="animation-delay: ${index * 0.1}s;">
                <div class="news-article-title">
                    <a href="${article.link}" target="_blank">${article.title}</a>
                </div>
                <div class="news-article-meta">
                    <span class="sentiment-badge ${article.sentiment.toLowerCase()}">
                        ${article.sentiment}
                    </span>
                    <span class="sentiment-score">Score: ${article.score > 0 ? '+' : ''}${article.score}%</span>
                </div>
            </div>
        `).join('');
    }

    // Initialize
    renderStocks(); // Render all stocks initially
    updateWatchlistUI(); // Initialize watchlist UI on page load
});
