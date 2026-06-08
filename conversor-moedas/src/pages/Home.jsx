import CurrencyConverter from '../components/CurrencyConverter/CurrencyConverter';
import ExchangeChart from '../components/ExchangeChart/ExchangeChart';
import NewsList from '../components/NewsList/NewsList';
import styles from './Home.module.css';

/**
 * Página principal — organiza o layout dos três painéis.
 */
function Home({
  baseCurrency,
  targetCurrency,
  onBaseCurrencyChange,
  onTargetCurrencyChange,
  onSwap,
}) {
  return (
    <main className={styles.main}>
      {/* Painel esquerdo: Conversor */}
      <section className={styles.converterSection}>
        <CurrencyConverter
          baseCurrency={baseCurrency}
          targetCurrency={targetCurrency}
          onBaseCurrencyChange={onBaseCurrencyChange}
          onTargetCurrencyChange={onTargetCurrencyChange}
          onSwap={onSwap}
        />
      </section>

      {/* Painel direito: Gráfico */}
      <section className={styles.chartSection}>
        <ExchangeChart
          baseCurrency={baseCurrency}
          targetCurrency={targetCurrency}
        />
      </section>

      {/* Rodapé full-width: Notícias */}
      <section className={styles.newsSection}>
        <NewsList currency={baseCurrency} />
      </section>
    </main>
  );
}

export default Home;
