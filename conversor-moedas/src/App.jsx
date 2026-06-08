import { useState, useEffect } from 'react';
import { TrendingUp, Moon, Sun, BarChart2 } from 'lucide-react';
import Home from './pages/Home';
import './styles/global.css';
import styles from './App.module.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    /* Persiste preferência de tema no localStorage */
    const saved = localStorage.getItem('ct-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [baseCurrency, setBaseCurrency]     = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('BRL');

  /* Aplica o atributo data-theme no <html> sempre que darkMode mudar */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('ct-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSwap = () => {
    setBaseCurrency(targetCurrency);
    setTargetCurrency(baseCurrency);
  };

  return (
    <div className={styles.app}>
      {/* ---- Header ---- */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.logoBox}>
            <BarChart2 size={22} />
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Currency Tracker</span>
            <span className={styles.brandSub}>Cotações em tempo real</span>
          </div>
        </div>

        <nav className={styles.nav}>
          <div className={styles.pairBadge}>
            <TrendingUp size={14} />
            {baseCurrency} / {targetCurrency}
          </div>
          <button
            className={styles.themeBtn}
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
            title={darkMode ? 'Modo claro' : 'Modo escuro'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>

      {/* ---- Page ---- */}
      <Home
        baseCurrency={baseCurrency}
        targetCurrency={targetCurrency}
        onBaseCurrencyChange={setBaseCurrency}
        onTargetCurrencyChange={setTargetCurrency}
        onSwap={handleSwap}
      />

      {/* ---- Footer ---- */}
      <footer className={styles.footer}>
        <p>
          Dados de câmbio:{' '}
          <a href="https://www.frankfurter.app" target="_blank" rel="noopener noreferrer">
            Frankfurter API
          </a>{' '}
          · Notícias:{' '}
          <a href="https://gnews.io" target="_blank" rel="noopener noreferrer">
            GNews
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
