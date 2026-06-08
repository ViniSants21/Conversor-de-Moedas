import { useState, useEffect } from 'react';

/**
 * Retorna o valor atualizado somente após o delay informado (ms).
 * Útil para evitar chamadas de API a cada tecla digitada.
 */
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
