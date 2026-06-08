import styles from './Loading.module.css';

/**
 * Spinner de carregamento reutilizável.
 * @param {string} message - Texto exibido abaixo do spinner
 * @param {string} size    - "sm" | "md" | "lg"
 */
function Loading({ message = 'Carregando...', size = 'md' }) {
  return (
    <div className={styles.container}>
      <div className={`${styles.spinner} ${styles[size]}`} />
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default Loading;
