import { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { Calendar } from 'lucide-react';
import Loading from '../Loading/Loading';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { getHistoricalData } from '../../services/frankfurterApi';
import styles from './ExchangeChart.module.css';

/** Tooltip customizado do gráfico */
function CustomTooltip({ active, payload, label, target }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipDate}>{label}</p>
      <p className={styles.tooltipValue}>
        {payload[0].value?.toFixed(4)} <span className={styles.tooltipCurrency}>{target}</span>
      </p>
    </div>
  );
}

const PERIODS = [
  { label: '7 dias',  value: 7  },
  { label: '30 dias', value: 30 },
];

function ExchangeChart({ baseCurrency, targetCurrency }) {
  const [chartData, setChartData] = useState([]);
  const [period, setPeriod]       = useState(30);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);

  const fetchHistory = () => {
    if (!baseCurrency || !targetCurrency || baseCurrency === targetCurrency) return;

    setLoading(true);
    setError(null);

    getHistoricalData(baseCurrency, targetCurrency, period)
      .then(({ rates }) => {
        const points = Object.entries(rates).map(([date, r]) => ({
          date: new Date(date).toLocaleDateString('pt-BR', {
            month: 'short',
            day:   'numeric',
          }),
          rate: r[targetCurrency],
        }));
        setChartData(points);
      })
      .catch(() => setError('Erro ao obter histórico das cotações.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHistory();
  }, [baseCurrency, targetCurrency, period]); // eslint-disable-line react-hooks/exhaustive-deps

  const isSameCurrency = baseCurrency === targetCurrency;

  /* Calcula mínimo e máximo para o domínio do eixo Y */
  const rates    = chartData.map((d) => d.rate).filter(Boolean);
  const minRate  = rates.length ? Math.min(...rates) : 'auto';
  const maxRate  = rates.length ? Math.max(...rates) : 'auto';
  const padding  = rates.length ? (maxRate - minRate) * 0.05 : 0;

  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Calendar size={20} className={styles.cardIcon} />
          <h2 className={styles.cardTitle}>Histórico de Cotações</h2>
        </div>
        <div className={styles.periodBtns}>
          {PERIODS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setPeriod(value)}
              className={`${styles.periodBtn} ${period === value ? styles.periodActive : ''}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {!isSameCurrency && (
        <p className={styles.subtitle}>
          {baseCurrency} → {targetCurrency} · últimos {period} dias
        </p>
      )}

      {isSameCurrency && (
        <p className={styles.sameMsg}>Selecione moedas diferentes para ver o histórico.</p>
      )}

      {!isSameCurrency && loading && (
        <Loading size="md" message="Carregando histórico..." />
      )}

      {!isSameCurrency && !loading && error && (
        <ErrorMessage message={error} onRetry={fetchHistory} />
      )}

      {!isSameCurrency && !loading && !error && chartData.length > 0 && (
        <div className={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--chart-grid)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={60}
                domain={[minRate - padding, maxRate + padding]}
                tickFormatter={(v) => v.toFixed(2)}
              />
              <Tooltip content={<CustomTooltip target={targetCurrency} />} />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="var(--chart-line)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: 'var(--chart-dot)', stroke: 'var(--bg-card)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default ExchangeChart;
