# Trading Analysis App

A real-time trading analysis dashboard for monitoring Cryptocurrency and Forex markets with intelligent price alerts and technical indicators.

![Trading Analysis Dashboard](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)

## Features

### 🚀 Core Functionality
- **Dual Market Support**: Track both Cryptocurrency and Forex markets
- **Real-Time Price Updates**: Live price monitoring with 3-second refresh intervals
- **Intelligent Alert System**: Automatic notifications for significant price movements (>2% surge)
- **Technical Analysis**: RSI, MACD signals, and trend indicators
- **Interactive Charts**: Dynamic price charts powered by Recharts

### 💰 Cryptocurrency Markets
Track major cryptocurrencies including:
- Bitcoin (BTC)
- Ethereum (ETH)
- Binance Coin (BNB)
- Solana (SOL)
- Ripple (XRP)
- Cardano (ADA)
- Dogecoin (DOGE)
- Avalanche (AVAX)

### 💱 Forex Markets
Monitor popular forex pairs:
- EUR/USD
- GBP/USD
- USD/JPY
- AUD/USD
- USD/CAD
- NZD/USD

## Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Charts**: Recharts 2.12
- **Icons**: Lucide React 0.263

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup Steps

1. **Clone or create the project directory**
```bash
mkdir trading-analysis-app
cd trading-analysis-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Tailwind CSS**

Create `tailwind.config.js`:
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Create `postcss.config.js`:
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

4. **Update src/index.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

5. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:5173` to view the app.

## Usage

### Switching Markets
- Click the **Cryptocurrency** or **Forex** tabs to switch between markets
- Each market displays real-time prices and technical indicators

### Viewing Detailed Charts
- Click on any asset card to view its detailed price chart
- The chart updates in real-time showing price movements

### Monitoring Alerts
- Price alerts appear in the right panel when significant movements occur
- Alerts show the cryptocurrency, percentage increase, and timestamp

### Technical Indicators
Each asset card displays:
- **Current Price**: Real-time market price
- **% Change**: Percentage change from previous price
- **RSI**: Relative Strength Index (30-70 range)
- **Signal**: Bullish or Bearish market signal

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the dist folder to Netlify
```

### GitHub Pages
```bash
npm run deploy
```

## Project Structure

```
trading-analysis-app/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx              # Main trading app component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles with Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Features Breakdown

### Real-Time Price Simulation
The app simulates real-time market conditions with:
- Realistic price volatility
- Market trend indicators
- Random price fluctuations mimicking actual market behavior

### Alert System
Monitors all tracked assets and triggers alerts when:
- Price increases by more than 2% in a single update
- Displays alert history with timestamps
- Shows asset symbol, percentage gain, and current price

### Technical Analysis Tools
- **RSI (Relative Strength Index)**: Measures momentum (30-70 range)
- **MACD**: Moving Average Convergence Divergence signals
- **Trend Indicators**: Visual up/down trend arrows
- **Price Charts**: 20-minute historical price data

## Customization

### Adding More Assets

**For Cryptocurrency:**
Edit the `cryptoSymbols` array in `App.jsx`:
```javascript
const cryptoSymbols = ['BTC', 'ETH', 'BNB', 'SOL', 'YOUR_COIN'];
```

**For Forex:**
Edit the `forexPairs` array in `App.jsx`:
```javascript
const forexPairs = ['EUR/USD', 'GBP/USD', 'YOUR_PAIR'];
```

### Adjusting Update Frequency
Change the interval in the `useEffect` hook:
```javascript
const interval = setInterval(() => {
  // Update logic
}, 3000); // Change 3000 to your desired milliseconds
```

### Modifying Alert Threshold
Adjust the percentage threshold for alerts:
```javascript
if (change > 2) { // Change 2 to your desired percentage
  // Alert logic
}
```

## Performance Optimization

- Uses React's `useEffect` for efficient updates
- Implements proper cleanup in intervals
- Optimized re-renders with state management
- Responsive design for mobile and desktop

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

## Roadmap

Future enhancements planned:
- [ ] Integration with real trading APIs (Binance, Coinbase, etc.)
- [ ] User authentication and portfolio tracking
- [ ] Advanced charting with multiple timeframes
- [ ] Email/SMS notifications for price alerts
- [ ] Historical data analysis and backtesting
- [ ] Custom watchlists
- [ ] Dark mode support
- [ ] Multi-language support

## Disclaimer

This application is for educational and informational purposes only. It does not provide financial advice. The simulated prices are for demonstration purposes and do not reflect actual market data. Always do your own research before making trading decisions.

---

**Built with ❤️ using React and Vite**
