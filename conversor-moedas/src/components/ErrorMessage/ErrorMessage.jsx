import { AlertCircle, RefreshCw } from 'lucide-react';
import styles from './ErrorMessage.module.css';

/**
 * Exibe mensagem de erro com ícone.
 * @param {string}   message  - Texto do erro
 * @param {Function} onRetry  - Callback para tentar novamente (opcional)
 */
function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.container}>
      <AlertCircle className={styles.icon} size={20} />
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry}>
          <RefreshCw size={14} />
          Tentar novamente
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
