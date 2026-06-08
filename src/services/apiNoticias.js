const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
const GNEWS_BASE = 'https://gnews.io/api/v4/search';

// Mapeamento de moedas para termos de busca
const currencyTerms = {
  'BRL': 'Real brasileiro economia',
  'USD': 'Dólar americano economia',
  'EUR': 'Euro economia',
  'GBP': 'Libra esterlina economia',
  'JPY': 'Iene japonês economia',
  'CNY': 'Yuan chinês economia',
  'CAD': 'Dólar canadense economia',
  'AUD': 'Dólar australiano economia',
  'CHF': 'Franco suíço economia',
  'BTC': 'Bitcoin criptomoeda'
};

export const getNoticias = async (moeda) => {
  // Se não tiver chave da API, retorna notícias mockadas
  if (!GNEWS_API_KEY || GNEWS_API_KEY === 'sua_chave_aqui') {
    console.warn('API key não configurada. Usando dados mockados.');
    return getMockNoticias(moeda);
  }

  try {
    const searchTerm = currencyTerms[moeda] || `${moeda} economia`;
    const response = await axios.get(GNEWS_BASE, {
      params: {
        q: searchTerm,
        lang: 'pt',
        country: 'br',
        max: 10,
        token: GNEWS_API_KEY
      }
    });
    
    return response.data.articles.map(article => ({
      title: article.title,
      source: article.source.name,
      link: article.url,
      publishedAt: article.publishedAt,
      description: article.description
    }));
  } catch (error) {
    console.error('Erro ao buscar notícias:', error);
    // Retorna mock em caso de erro
    return getMockNoticias(moeda);
  }
};

// Notícias mockadas para fallback
const getMockNoticias = (moeda) => {
  const mockNoticias = {
    'BRL': [
      {
        title: 'BC reduz taxa de juros e impacta cotação do Real',
        source: 'Portal Econômico',
        link: '#',
        publishedAt: new Date().toISOString()
      },
      {
        title: 'Exportações em alta fortalecem o Real frente ao Dólar',
        source: 'Financial Times Brasil',
        link: '#',
        publishedAt: new Date().toISOString()
      }
    ],
    'USD': [
      {
        title: 'Decisão do Fed sobre juros movimenta o Dólar global',
        source: 'Wall Street Journal',
        link: '#',
        publishedAt: new Date().toISOString()
      },
      {
        title: 'Dólar recua após dados de emprego nos EUA',
        source: 'Bloomberg',
        link: '#',
        publishedAt: new Date().toISOString()
      }
    ]
  };
  
  return mockNoticias[moeda] || [
    {
      title: `${moeda} apresenta volatilidade no mercado internacional`,
      source: 'Reuters',
      link: '#',
      publishedAt: new Date().toISOString()
    },
    {
      title: `Investidores monitoram cenário econômico para ${moeda}`,
      source: 'Economia Hoje',
      link: '#',
      publishedAt: new Date().toISOString()
    }
  ];
};