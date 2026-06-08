import { useEffect, useState } from 'react';
import { getNoticias } from '../services/apiNoticias';
import LoadingSpinner from './LoadingSpinner';

const ListaNoticias = ({ moeda }) => {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const carregarNoticias = async () => {
      if (!moeda) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await getNoticias(moeda);
        setNoticias(data);
      } catch (err) {
        setError('Não foi possível carregar as notícias');
        setNoticias([]);
      } finally {
        setLoading(false);
      }
    };
    
    carregarNoticias();
  }, [moeda]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR');
  };

  if (loading) return <LoadingSpinner />;
  
  return (
    <div className="noticias">
      <h3>Notícias sobre {moeda}</h3>
      
      {error && (
        <div className="error-message info">
          ℹ️ {error} - Exibindo notícias anteriores
        </div>
      )}
      
      {noticias.length === 0 && !loading && (
        <div className="sem-dados">
          Nenhuma notícia encontrada para {moeda}
        </div>
      )}
      
      <div className="noticias-lista">
        {noticias.map((noticia, index) => (
          <article key={index} className="noticia-card">
            <h4>{noticia.title}</h4>
            <div className="noticia-meta">
              <span className="noticia-fonte">📰 {noticia.source}</span>
              {noticia.publishedAt && (
                <span className="noticia-data">📅 {formatDate(noticia.publishedAt)}</span>
              )}
            </div>
            {noticia.description && (
              <p className="noticia-descricao">{noticia.description.substring(0, 150)}...</p>
            )}
            <a 
              href={noticia.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="noticia-link"
            >
              Leia mais →
            </a>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ListaNoticias;