import styles from './CurrencySelector.module.css';

/**
 * Select estilizado para escolha de moeda.
 * @param {string}   label      - Rótulo do campo
 * @param {string}   value      - Código da moeda selecionada
 * @param {Object}   currencies - Mapa { "USD": "US Dollar", ... }
 * @param {Function} onChange   - Callback com o novo código
 * @param {boolean}  loading    - Exibe skeleton enquanto carrega
 */
function CurrencySelector({ label, value, currencies, onChange, loading }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>
      {loading ? (
        <div className={`${styles.skeleton} skeleton-animated`} />
      ) : (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.select}
        >
          {Object.entries(currencies).map(([code, name]) => (
            <option key={code} value={code}>
              {code} — {name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

export default CurrencySelector;
