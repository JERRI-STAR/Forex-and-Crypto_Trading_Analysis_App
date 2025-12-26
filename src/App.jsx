import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Bitcoin, Bell, RefreshCw, AlertCircle } from 'lucide-react';

const TradingAnalysisApp = () => {
  const [activeTab, setActiveTab] = useState('crypto');
  const [cryptoPrices, setCryptoPrices] = useState({});
  const [forexRates, setForexRates] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState('BTC');

  // Crypto symbols to track
  const cryptoSymbols = ['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'ADA', 'DOGE', 'AVAX'];
  
  // Forex pairs to track
  const forexPairs = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD', 'NZD/USD'];

  // Simulate real-time price data
  const generatePrice = (base, volatility) => {
    return base * (1 + (Math.random() - 0.5) * volatility);
  };

  // Initialize prices
  useEffect(() => {
    const basePrices = {
      BTC: 43000,
      ETH: 2300,
      BNB: 320,
      SOL: 98,
      XRP: 0.62,
      ADA: 0.58,
      DOGE: 0.087,
      AVAX: 38
    };

    const baseForex = {
      'EUR/USD': 1.0850,
      'GBP/USD': 1.2680,
      'USD/JPY': 148.50,
      'AUD/USD': 0.6580,
      'USD/CAD': 1.3520,
      'NZD/USD': 0.6120
    };

    setCryptoPrices(basePrices);
    setForexRates(baseForex);
    setLoading(false);

    // Generate initial chart data
    const initialData = Array.from({ length: 20 }, (_, i) => ({
      time: `${i}m`,
      price: basePrices[selectedAsset] * (1 + (Math.random() - 0.5) * 0.02)
    }));
    setChartData(initialData);
  }, []);

  // Update prices periodically
  useEffect(() => {
    const interval = setInterval(() => {
      // Update crypto prices
      setCryptoPrices(prev => {
        const updated = {};
        Object.keys(prev).forEach(symbol => {
          const oldPrice = prev[symbol];
          const newPrice = generatePrice(oldPrice, 0.005);
          updated[symbol] = newPrice;

          // Check for significant price increase (>2% in one update)
          const change = ((newPrice - oldPrice) / oldPrice) * 100;
          if (change > 2) {
            const alert = {
              id: Date.now() + Math.random(),
              type: 'crypto',
              symbol,
              message: `${symbol} is rising! +${change.toFixed(2)}%`,
              price: newPrice,
              timestamp: new Date().toLocaleTimeString()
            };
            setAlerts(prev => [alert, ...prev].slice(0, 10));
          }
        });
        return updated;
      });

      // Update forex rates
      setForexRates(prev => {
        const updated = {};
        Object.keys(prev).forEach(pair => {
          updated[pair] = generatePrice(prev[pair], 0.002);
        });
        return updated;
      });

      // Update chart data
      setChartData(prev => {
        const latest = prev[prev.length - 1];
        const basePrice = activeTab === 'crypto' 
          ? cryptoPrices[selectedAsset] 
          : forexRates[selectedAsset];
        
        const newPoint = {
          time: `${prev.length}m`,
          price: generatePrice(basePrice || latest.price, 0.003)
        };
        return [...prev.slice(1), newPoint];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [cryptoPrices, forexRates, activeTab, selectedAsset]);

  // Calculate technical indicators
  const calculateChange = (current, base) => {
    return ((current - base) / base * 100).toFixed(2);
  };

  const getIndicator = (symbol, price) => {
    const trend = Math.random() > 0.5 ? 'up' : 'down';
    const rsi = (Math.random() * 40 + 30).toFixed(1);
    const macd = trend === 'up' ? 'Bullish' : 'Bearish';
    
    return { trend, rsi, macd };
  };

  const AssetCard = ({ symbol, price, type }) => {
    const indicators = getIndicator(symbol, price);
    const change = calculateChange(price, price * 0.98);
    const isPositive = parseFloat(change) > 0;

    return (
      <div 
        className={`bg-white rounded-lg shadow-md p-4 cursor-pointer transition-all hover:shadow-lg ${
          selectedAsset === symbol ? 'ring-2 ring-blue-500' : ''
        }`}
        onClick={() => setSelectedAsset(symbol)}
      >
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            {type === 'crypto' ? (
              <Bitcoin className="w-5 h-5 text-orange-500" />
            ) : (
              <DollarSign className="w-5 h-5 text-green-600" />
            )}
            <span className="font-bold text-lg">{symbol}</span>
          </div>
          {isPositive ? (
            <TrendingUp className="w-5 h-5 text-green-500" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-500" />
          )}
        </div>
        
        <div className="mb-2">
          <div className="text-2xl font-bold">
            ${typeof price === 'number' ? price.toFixed(price < 1 ? 4 : 2) : '0.00'}
          </div>
          <div className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}{change}%
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs mt-3 pt-3 border-t">
          <div>
            <div className="text-gray-500">RSI</div>
            <div className="font-semibold">{indicators.rsi}</div>
          </div>
          <div>
            <div className="text-gray-500">Signal</div>
            <div className={`font-semibold ${indicators.macd === 'Bullish' ? 'text-green-600' : 'text-red-600'}`}>
              {indicators.macd}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-800">Trading Analysis Dashboard</h1>
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
          
          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('crypto')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === 'crypto'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Bitcoin className="w-4 h-4 inline mr-2" />
              Cryptocurrency
            </button>
            <button
              onClick={() => setActiveTab('forex')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === 'forex'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <DollarSign className="w-4 h-4 inline mr-2" />
              Forex
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">
              {selectedAsset} Price Chart
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Alerts Panel */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-bold">Price Alerts</h2>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="text-gray-500 text-center py-8">
                  <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No alerts yet. Monitoring prices...</p>
                </div>
              ) : (
                alerts.map(alert => (
                  <div key={alert.id} className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600 mt-1" />
                      <div className="flex-1">
                        <div className="font-semibold text-green-800">{alert.message}</div>
                        <div className="text-xs text-green-600 mt-1">
                          Price: ${alert.price.toFixed(2)} • {alert.timestamp}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Asset Grid */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            {activeTab === 'crypto' ? 'Cryptocurrency Markets' : 'Forex Markets'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeTab === 'crypto' ? (
              cryptoSymbols.map(symbol => (
                <AssetCard
                  key={symbol}
                  symbol={symbol}
                  price={cryptoPrices[symbol]}
                  type="crypto"
                />
              ))
            ) : (
              forexPairs.map(pair => (
                <AssetCard
                  key={pair}
                  symbol={pair}
                  price={forexRates[pair]}
                  type="forex"
                />
              ))
            )}
          </div>
        </div>

        {/* Analysis Summary */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Market Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-sm text-blue-600 font-semibold mb-1">Market Sentiment</div>
              <div className="text-2xl font-bold text-blue-800">Bullish</div>
              <div className="text-xs text-blue-600 mt-2">Based on current trends</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-sm text-green-600 font-semibold mb-1">Active Alerts</div>
              <div className="text-2xl font-bold text-green-800">{alerts.length}</div>
              <div className="text-xs text-green-600 mt-2">Price surge notifications</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-sm text-purple-600 font-semibold mb-1">Tracking Assets</div>
              <div className="text-2xl font-bold text-purple-800">
                {activeTab === 'crypto' ? cryptoSymbols.length : forexPairs.length}
              </div>
              <div className="text-xs text-purple-600 mt-2">Live monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingAnalysisApp;
