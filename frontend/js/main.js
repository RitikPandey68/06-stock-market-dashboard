// ===================================================
// TradePulse — Stock Market Dashboard JS
// ===================================================

const stocks = [
  { ticker: 'AAPL', name: 'Apple Inc.', logo: '🍎', price: 178.45, change: 1.25, history: [175, 176, 174, 177, 176.5, 178, 178.45] },
  { ticker: 'MSFT', name: 'Microsoft Corp.', logo: '🪟', price: 402.15, change: -0.45, history: [405, 404, 406, 403, 401, 402.5, 402.15] },
  { ticker: 'TSLA', name: 'Tesla Inc.', logo: '🚗', price: 185.30, change: -2.15, history: [192, 190, 188, 187, 184, 186, 185.30] },
  { ticker: 'NVDA', name: 'Nvidia Corp.', logo: '🎮', price: 875.12, change: 5.82, history: [820, 835, 840, 860, 855, 870, 875.12] },
  { ticker: 'AMZN', name: 'Amazon.com Inc.', logo: '📦', price: 174.60, change: 0.85, history: [172, 173, 171, 174, 173.8, 175, 174.60] },
  { ticker: 'GOOGL', name: 'Alphabet Inc.', logo: '🔍', price: 148.20, change: -1.12, history: [151, 150, 149, 148, 147, 149, 148.20] },
  { ticker: 'RELIANCE', name: 'Reliance Industries', logo: '🔷', price: 2920.50, change: 1.65, history: [2870, 2890, 2885, 2910, 2900, 2915, 2920.50] },
  { ticker: 'TCS', name: 'Tata Consultancy Services', logo: '❄️', price: 3885.00, change: -0.32, history: [3910, 3900, 3890, 3880, 3895, 3882, 3885.00] }
];

const news = [
  { source: 'Reuters', title: 'NVIDIA CEO reveals next-gen Rubin architecture for high-performance data centers.', time: '12 mins ago' },
  { source: 'Bloomberg', title: 'Federal Reserve hints at interest rate stability amid steady GDP growth markers.', time: '45 mins ago' },
  { source: 'MarketWatch', title: 'Apple stock regains strength as visual AI feature leaks drive consumer upgrade optimism.', time: '2 hours ago' },
  { source: 'Nikkei', title: 'Global microchip constraints ease as regional fabrication clusters go online.', time: '4 hours ago' }
];

// STATE
let state = {
  section: 'home',
  activeTicker: 'AAPL',
  orderType: 'buy',
  cash: 50000.00,
  holdings: [
    { ticker: 'AAPL', name: 'Apple Inc.', shares: 15, avgCost: 172.50 },
    { ticker: 'NVDA', name: 'Nvidia Corp.', shares: 5, avgCost: 810.00 }
  ],
  transactions: [
    { type: 'BUY', ticker: 'AAPL', shares: 15, price: 172.50, time: '2 days ago' },
    { type: 'BUY', ticker: 'NVDA', shares: 5, price: 810.00, time: '1 day ago' }
  ],
  chart: null
};

document.addEventListener('DOMContentLoaded', () => {
  setupHamburger();
  renderTickerRibbon();
  renderWatchlist();
  renderNews();
  updateStockHeader();
  renderHoldingsTable();
  renderTransactionsList();
  calculateTotalOrderCost();

  // Price ticks interval (simulates web socket prices)
  setInterval(simulateLivePriceTicks, 4000);
});

// ===== NAVIGATION =====
function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(`section-${section}`)?.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector(`.nav-link[onclick*="${section}"]`)?.classList.add('active');

  state.section = section;

  if (section === 'market') {
    setTimeout(loadStockChart, 150);
  } else if (section === 'portfolio') {
    renderHoldingsTable();
    updatePortfolioStats();
  }

  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupHamburger() {
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

// ===== RENDER TICKER RIBBON =====
function renderTickerRibbon() {
  const scroll = document.getElementById('tickerScroll');
  // Duplicate array for infinite scroll look
  const duplicated = [...stocks, ...stocks, ...stocks];
  scroll.innerHTML = duplicated.map(s => {
    const isGreen = s.change >= 0;
    return `
      <div class="ticker-item" onclick="selectStock('${s.ticker}')">
        <span class="ticker-symbol">${s.ticker}</span>
        <span class="ticker-val">$${s.price.toFixed(2)}</span>
        <span class="ticker-chg ${isGreen ? 'green' : 'red'}">${isGreen ? '+' : ''}${s.change.toFixed(2)}%</span>
      </div>
    `;
  }).join('');
}

// ===== RENDER WATCHLIST =====
function renderWatchlist() {
  const container = document.getElementById('watchlistItems');
  container.innerHTML = stocks.map(s => {
    const isGreen = s.change >= 0;
    return `
      <div class="watchlist-item ${s.ticker === state.activeTicker ? 'active' : ''}" onclick="selectStock('${s.ticker}')">
        <div class="wi-left">
          <span class="wi-logo">${s.logo}</span>
          <div>
            <span class="wi-name">${s.name}</span>
            <span class="wi-ticker">${s.ticker}</span>
          </div>
        </div>
        <div>
          <div class="wi-price">$${s.price.toFixed(2)}</div>
          <span class="wi-change ${isGreen ? 'green' : 'red'}">${isGreen ? '+' : ''}${s.change.toFixed(2)}%</span>
        </div>
      </div>
    `;
  }).join('');
}

function filterWatchlist() {
  const query = document.getElementById('tickerSearch').value.toLowerCase();
  const container = document.getElementById('watchlistItems');
  const filtered = stocks.filter(s => s.ticker.toLowerCase().includes(query) || s.name.toLowerCase().includes(query));

  container.innerHTML = filtered.map(s => {
    const isGreen = s.change >= 0;
    return `
      <div class="watchlist-item ${s.ticker === state.activeTicker ? 'active' : ''}" onclick="selectStock('${s.ticker}')">
        <div class="wi-left">
          <span class="wi-logo">${s.logo}</span>
          <div>
            <span class="wi-name">${s.name}</span>
            <span class="wi-ticker">${s.ticker}</span>
          </div>
        </div>
        <div>
          <div class="wi-price">$${s.price.toFixed(2)}</div>
          <span class="wi-change ${isGreen ? 'green' : 'red'}">${isGreen ? '+' : ''}${s.change.toFixed(2)}%</span>
        </div>
      </div>
    `;
  }).join('');
}

// ===== SELECT STOCK =====
function selectStock(ticker) {
  state.activeTicker = ticker;
  updateStockHeader();
  renderWatchlist();
  loadStockChart();
  calculateTotalOrderCost();
}

function updateStockHeader() {
  const s = stocks.find(x => x.ticker === state.activeTicker);
  if (!s) return;

  document.getElementById('activeName').textContent = s.name;
  document.getElementById('activeTicker').textContent = s.ticker;
  document.getElementById('activePrice').textContent = `$${s.price.toFixed(2)}`;
  document.getElementById('activeLogo').textContent = s.logo;

  const isGreen = s.change >= 0;
  const changeEl = document.getElementById('activeChange');
  changeEl.className = `sh-change ${isGreen ? 'green' : 'red'}`;
  changeEl.textContent = `${isGreen ? '+' : ''}${s.change.toFixed(2)}% (+$${(s.price * Math.abs(s.change)/100).toFixed(2)})`;
}

// ===== LOAD CHART JS GRAPH =====
function loadStockChart() {
  const s = stocks.find(x => x.ticker === state.activeTicker);
  if (!s) return;

  const ctx = document.getElementById('activeStockChart')?.getContext('2d');
  if (!ctx) return;

  if (state.chart) {
    state.chart.destroy();
  }

  // Generate mock past hourly times
  const labels = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '15:30'];
  const color = s.change >= 0 ? '#0ecb81' : '#f6465d';

  state.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: s.ticker,
        data: s.history,
        borderColor: color,
        borderWidth: 2,
        tension: 0.2,
        fill: true,
        backgroundColor: s.change >= 0 ? 'rgba(14,203,129,0.03)' : 'rgba(246,70,93,0.03)',
        pointRadius: 4,
        pointBackgroundColor: color
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#475569' } },
        y: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#475569' } }
      }
    }
  });
}

// ===== PLACE simulated ORDER =====
function switchOrderType(type) {
  state.orderType = type;
  document.querySelectorAll('.order-tab').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');

  const btn = document.getElementById('btnPlaceOrder');
  btn.className = `btn-order ${type}`;
  btn.textContent = `Place ${type.toUpperCase()} Order`;
}

function calculateTotalOrderCost() {
  const s = stocks.find(x => x.ticker === state.activeTicker);
  if (!s) return;

  const qty = parseInt(document.getElementById('tradeQty').value) || 0;
  const cost = qty * s.price;
  document.getElementById('orderTotalCostLabel').textContent = `$${cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('availableCashLabel').textContent = `$${state.cash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function executeMockTrade() {
  const s = stocks.find(x => x.ticker === state.activeTicker);
  if (!s) return;

  const qty = parseInt(document.getElementById('tradeQty').value) || 0;
  if (qty <= 0) { showToast("Invalid amount!", "error"); return; }

  const totalCost = qty * s.price;

  if (state.orderType === 'buy') {
    if (totalCost > state.cash) {
      showToast("Insufficient mock funds!", "error");
      return;
    }
    state.cash -= totalCost;

    // Add to holding
    const hold = state.holdings.find(h => h.ticker === s.ticker);
    if (hold) {
      hold.avgCost = ((hold.shares * hold.avgCost) + totalCost) / (hold.shares + qty);
      hold.shares += qty;
    } else {
      state.holdings.push({ ticker: s.ticker, name: s.name, shares: qty, avgCost: s.price });
    }

    state.transactions.unshift({ type: 'BUY', ticker: s.ticker, shares: qty, price: s.price, time: 'Just now' });
    showToast(`Successfully bought ${qty} shares of ${s.ticker}! 📈`, 'success');
  } else {
    // Sell
    const hold = state.holdings.find(h => h.ticker === s.ticker);
    if (!hold || hold.shares < qty) {
      showToast("You do not hold enough shares to sell!", "error");
      return;
    }
    state.cash += totalCost;
    hold.shares -= qty;
    if (hold.shares === 0) {
      state.holdings = state.holdings.filter(h => h.ticker !== s.ticker);
    }

    state.transactions.unshift({ type: 'SELL', ticker: s.ticker, shares: qty, price: s.price, time: 'Just now' });
    showToast(`Successfully sold ${qty} shares of ${s.ticker}! 📉`, 'success');
  }

  calculateTotalOrderCost();
  renderTransactionsList();
  renderHoldingsTable();
  updatePortfolioStats();
}

// ===== TRANSACTIONS LOG =====
function renderTransactionsList() {
  const container = document.getElementById('recentTradesList');
  container.innerHTML = state.transactions.map(t => `
    <div class="trade-log-entry">
      <span class="t-badge ${t.type.toLowerCase()}">${t.type}</span>
      <span class="t-ticker">${t.ticker}</span>
      <span class="t-shares">${t.shares} units</span>
      <span class="t-price">$${t.price.toFixed(2)}</span>
      <span class="t-time">${t.time}</span>
    </div>
  `).join('');
}

// ===== HOLDINGS TABLE =====
function renderHoldingsTable() {
  const body = document.getElementById('holdingsTableBody');
  if (!body) return;

  if (state.holdings.length === 0) {
    body.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted)">You do not hold any shares yet. Go to Live Market to buy some!</td></tr>`;
    return;
  }

  body.innerHTML = state.holdings.map(h => {
    const s = stocks.find(x => x.ticker === h.ticker);
    const currPrice = s ? s.price : h.avgCost;
    const totalVal = h.shares * currPrice;
    const gainLoss = totalVal - (h.shares * h.avgCost);
    const pct = (gainLoss / (h.shares * h.avgCost)) * 100;
    const isGain = gainLoss >= 0;

    return `
      <tr>
        <td style="font-weight:700;color:var(--text-primary)">${h.ticker}</td>
        <td>${h.name}</td>
        <td>${h.shares}</td>
        <td>$${h.avgCost.toFixed(2)}</td>
        <td>$${currPrice.toFixed(2)}</td>
        <td style="font-weight:600;color:var(--text-primary)">$${totalVal.toFixed(2)}</td>
        <td style="font-weight:600;color:${isGain ? 'var(--color-green)' : 'var(--color-red)'}">
          ${isGain ? '+' : ''}$${gainLoss.toFixed(2)} (${isGain ? '+' : ''}${pct.toFixed(2)}%)
        </td>
        <td><button class="btn-trade-table" onclick="selectStock('${h.ticker}');showSection('market')">Trade</button></td>
      </tr>
    `;
  }).join('');
}

function updatePortfolioStats() {
  const holdVal = state.holdings.reduce((sum, h) => {
    const s = stocks.find(x => x.ticker === h.ticker);
    return sum + (h.shares * (s ? s.price : h.avgCost));
  }, 0);

  const netWorth = state.cash + holdVal;
  const initialCapital = 50000.00;
  const gain = netWorth - initialCapital;
  const pct = (gain / initialCapital) * 100;
  const isGain = gain >= 0;

  document.getElementById('portfolioNetWorth').textContent = `$${netWorth.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('portfolioCash').textContent = `$${state.cash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('portfolioHoldValue').textContent = `$${holdVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const returnEl = document.getElementById('portfolioReturns');
  returnEl.className = isGain ? 'green' : 'red';
  returnEl.textContent = `${isGain ? '+' : ''}$${gain.toFixed(2)} (${isGain ? '+' : ''}${pct.toFixed(2)}%)`;
}

// ===== FINANCIAL NEWS =====
function renderNews() {
  const grid = document.getElementById('marketNewsGrid');
  grid.innerHTML = news.map(n => `
    <div class="news-card">
      <span class="nc-source">${n.source}</span>
      <div class="nc-title">${n.title}</div>
      <div class="nc-time">${n.time}</div>
    </div>
  `).join('');
}

// ===== SIMULATE LIVE PRICE TICKS =====
function simulateLivePriceTicks() {
  stocks.forEach(s => {
    const changePct = (Math.random() - 0.48) * 0.8; // mostly upward drift
    const oldPrice = s.price;
    s.price = parseFloat((s.price * (1 + changePct / 100)).toFixed(2));
    s.change = parseFloat(((s.price - s.history[0]) / s.history[0] * 100).toFixed(2));

    // Append to history
    s.history.push(s.price);
    if (s.history.length > 7) s.history.shift();
  });

  renderTickerRibbon();
  renderWatchlist();
  updateStockHeader();
  calculateTotalOrderCost();

  if (state.section === 'market') {
    loadStockChart();
  } else if (state.section === 'portfolio') {
    renderHoldingsTable();
    updatePortfolioStats();
  }
}

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const existing = document.querySelector('.t-toast');
  if (existing) existing.remove();
  const colors = { success:'#0ecb81', error:'#f6465d', info:'#6366f1', warning:'#f59e0b' };
  const toast = document.createElement('div');
  toast.className = 't-toast';
  toast.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;background:#0d0d1a;border:1px solid ${colors[type]}40;border-left:3px solid ${colors[type]};border-radius:12px;padding:0.875rem 1.5rem;font-size:0.875rem;color:#f1f5f9;box-shadow:0 8px 32px rgba(0,0,0,0.5);max-width:320px`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
