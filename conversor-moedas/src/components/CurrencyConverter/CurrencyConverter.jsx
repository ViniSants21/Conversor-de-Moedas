import { useState, useEffect } from 'react';
import { ArrowLeftRight, TrendingUp } from 'lucide-react';
import CurrencySelector from '../CurrencySelector/CurrencySelector';
import Loading from '../Loading/Loading';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { getCurrencies, getExchangeRate } from '../../services/frankfurterApi';
import useDebounce from '../../hooks/useDebounce';
import styles from './CurrencyConverter.module.css';

/**
 * Formata valor com Intl.NumberFormat. Retorna fallback se a moeda for inválida.
 */
function formatCurrency(value, currency) {
  if (value == null || isNaN(value)) return '—';
  try {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(value);
  } catch {
    return `${Number(value).toFixed(4)} ${currency}`;
  }
}

function CurrencyConverter({
  baseCurrency,
  targetCurrency,
  onBaseCurrencyChange,
  onTargetCurrencyChange,
  onSwap,
}) {
  const [amount, setAmount]           = useState('1');
  const [currencies, setCurrencies]   = useState({});
  const [rate, setRate]               = useState(null);
  const [convertedValue, setConvertedValue] = useState(null);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [loadingRate, setLoadingRate] = useState(false);
  const [error, setError]             = useState(null);

  const debouncedAmount = useDebounce(amount, 500);

  /* Carrega lista de moedas uma única vez */
  useEffect(() => {
    getCurrencies()
      .then(setCurrencies)
      .catch(() => {})
      .finally(() => setLoadingCurrencies(false));
  }, []);

  /* Busca cotação toda vez que moedas ou valor mudam */
  useEffect(() => {
    if (!baseCurrency || !targetCurrency || baseCurrency === targetCurrency) {
      setRate(1);
      const num = parseFloat(debouncedAmount) || 0;
      setConvertedValue(num);
      return;
    }

    let cancelled = false;
    setLoadingRate(true);
    setError(null);

    getExchangeRate(baseCurrency, targetCurrency)
      .then(({ rates }) => {
        if (cancelled) return;
        const r = rates[targetCurrency];
        setRate(r);
        setConvertedValue((parseFloat(debouncedAmount) || 0) * r);
      })
      .catch(() => {
        if (!cancelled) setError('Não foi possível carregar a cotação.');
      })
      .finally(() => {
        if (!cancelled) setLoadingRate(false);
      });

    return () => { cancelled = true; };
  }, [baseCurrency, targetCurrency, debouncedAmount]);

  const handleAmountChange = (e) => {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d*$/.test(val)) setAmount(val);
  };

  const numAmount = parseFloat(amount) || 0;

  return (
    <div className={styles.card}>
      {/* Título */}
      <div className={styles.cardHeader}>
        <TrendingUp size={20} className={styles.cardIcon} />
        <h2 className={styles.cardTitle}>Conversor de Moedas</h2>
      </div>

      {/* Input de valor */}
      <div className={styles.amountGroup}>
        <label className={styles.label}>Valor</label>
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={handleAmountChange}
          className={styles.amountInput}
          placeholder="0.00"
        />
      </div>

      {/* Seletores de moeda */}
      <div className={styles.selectorsRow}>
        <CurrencySelector
          label="De"
          value={baseCurrency}
          currencies={currencies}
          onChange={onBaseCurrencyChange}
          loading={loadingCurrencies}
        />

        <button
          className={styles.swapBtn}
          onClick={onSwap}
          title="Inverter moedas"
          aria-label="Inverter moedas"
        >
          <ArrowLeftRight size={18} />
        </button>

        <CurrencySelector
          label="Para"
          value={targetCurrency}
          currencies={currencies}
          onChange={onTargetCurrencyChange}
          loading={loadingCurrencies}
        />
      </div>

      {/* Estados de loading / erro */}
      {loadingRate && <Loading size="sm" message="Calculando conversão..." />}
      {!loadingRate && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setError(null)}
        />
      )}

      {/* Resultado */}
      {!loadingRate && !error && convertedValue !== null && (
        <div className={styles.result}>
          <div className={styles.resultRow}>
            <span className={styles.resultFrom}>
              {formatCurrency(numAmount, baseCurrency)}
            </span>
            <span className={styles.resultSeparator}>=</span>
            <span className={styles.resultTo}>
              {formatCurrency(convertedValue, targetCurrency)}
            </span>
          </div>
          {rate !== null && baseCurrency !== targetCurrency && (
            <p className={styles.rateInfo}>
              1 {baseCurrency} = {rate.toFixed(6)} {targetCurrency}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default CurrencyConverter;
