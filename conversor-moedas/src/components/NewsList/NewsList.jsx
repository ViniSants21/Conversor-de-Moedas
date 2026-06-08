import { useState, useEffect } from 'react';
import { ExternalLink, Newspaper } from 'lucide-react';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { getCurrencyNews } from '../../services/newsApi';
import styles from './NewsList.module.css';

/** Cartão skeleton para o estado de carregamento */
function NewsSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={`${styles.skeletonImg} skeleton-animated`} />
      <div className={styles.skeletonBody}>
        <div className={`${styles.skeletonLine} ${styles.wide} skeleton-animated`} />
        <div className={`${styles.skeletonLine} ${styles.medium} skeleton-animated`} />
        <div className={`${styles.skeletonLine} ${styles.narrow} skeleton-animated`} />
      </div>
    </div>
  );
}

/** Formata data para pt-BR legível */
function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('pt-BR', {
      day:   '2-digit',
      month: 'short',
      year:  'numeric',
    });
  } catch {
    return dateStr;
  }
}

function NewsList({ currency }) {
  const [news, setNews]       = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [missingKey, setMissingKey] = useState(false);

  const fetchNews = () => {
    setLoading(true);
    setError(null);
    setMissingKey(false);

    getCurrencyNews(currency)
      .then(setNews)
      .catch((err) => {
        if (err.message === 'API_KEY_MISSING') {
          setMissingKey(true);
        } else {
          setError('Não foi possível carregar as notícias.');
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchNews();
  }, [currency]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.cardHeader}>
        <Newspaper size={20} className={styles.cardIcon} />
        <h2 className={styles.cardTitle}>Notícias do Mercado</h2>
        <span className={styles.badge}>{currency}</span>
      </div>

      {/* Skeleton loading */}
      {loading && (
        <div className={styles.list}>
          {Array.from({ length: 3 }).map((_, i) => (
            <NewsSkeleton key={i} />
          ))}
        </div>
      )}

      {/* API key não configurada */}
      {!loading && missingKey && (
        <div className={styles.setupHint}>
          <p>
            Configure sua chave de API do{' '}
            <a href="https://gnews.io" target="_blank" rel="noopener noreferrer">
              GNews
            </a>{' '}
            no arquivo <code>.env</code> para ver as notícias:
          </p>
          <pre className={styles.envExample}>VITE_GNEWS_API_KEY=sua_chave_aqui</pre>
        </div>
      )}

      {/* Erro genérico */}
      {!loading && error && (
        <ErrorMessage message={error} onRetry={fetchNews} />
      )}

      {/* Lista vazia */}
      {!loading && !error && !missingKey && news.length === 0 && (
        <p className={styles.empty}>Nenhuma notícia disponível no momento.</p>
      )}

      {/* Lista de notícias */}
      {!loading && !error && !missingKey && news.length > 0 && (
        <div className={styles.list}>
          {news.map((article, i) => (
            <article key={i} className={styles.newsCard}>
              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  className={styles.newsImg}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              )}
              <div className={styles.newsBody}>
                <h3 className={styles.newsTitle}>{article.title}</h3>
                {article.description && (
                  <p className={styles.newsDesc}>{article.description}</p>
                )}
                <div className={styles.newsMeta}>
                  {article.source?.name && (
                    <span className={styles.newsSource}>{article.source.name}</span>
                  )}
                  <span className={styles.newsDot}>·</span>
                  <span className={styles.newsDate}>{formatDate(article.publishedAt)}</span>
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.readMore}
                >
                  Ler notícia <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default NewsList;
