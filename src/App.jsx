import { useState, useEffect } from 'react';
import './App.css';
import { getMoedas } from './services/apiMoedas';
import ConversorMoedas from './components/ConversorMoedas';
import GraficoHistorico from './components/GraficoHistorico';
import ListaNoticias from './components/ListaNoticias';
import LoadingSpinner from './components/LoadingSpinner';
import SeletorMoeda from './components/SeletorMoeda';

function App() {
  const [moedas, setMoedas] = useState({});
  const [moedaOrigem, setMoedaOrigem] = useState('USD');
  const [moedaDestino, setMoedaDestino] = useState('BRL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0); // Para forçar atualização

  useEffect(() => {
    const carregarMoedas = async () => {
      try {
        const moedasDisponiveis = await getMoedas();
        setMoedas(moedasDisponiveis);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar moedas. Tente novamente.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    carregarMoedas();
  }, []);

  const handleConversaoChange = (dados) => {
    if (dados && dados.inverter) {
      // Inverter as moedas
      setMoedaOrigem(moedaDestino);
      setMoedaDestino(moedaOrigem);
      setRefreshKey(prev => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="app-loading">
        <LoadingSpinner />
        <p>Carregando moedas disponíveis...</p>
      </div>
    );
  }

  if (error && Object.keys(moedas).length === 0) {
    return (
      <div className="app-error">
        <h2>⚠️ Erro</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Tentar novamente</button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💱 Conversor de Moedas</h1>
        <p>Cotações em tempo real, histórico e notícias</p>
      </header>
      
      <main className="app-main">
        <div className="seletores-principais">
          <SeletorMoeda
            label="Moeda de Origem"
            value={moedaOrigem}
            onChange={setMoedaOrigem}
            moedas={moedas}
          />
          
          <SeletorMoeda
            label="Moeda de Destino"
            value={moedaDestino}
            onChange={setMoedaDestino}
            moedas={moedas}
          />
        </div>
        
        <ConversorMoedas
          key={refreshKey}
          moedas={moedas}
          moedaOrigem={moedaOrigem}
          moedaDestino={moedaDestino}
          onConversaoChange={handleConversaoChange}
        />
        
        <GraficoHistorico
          key={`${moedaOrigem}-${moedaDestino}`}
          moedaOrigem={moedaOrigem}
          moedaDestino={moedaDestino}
          dias={30}
        />
        
        <ListaNoticias 
          key={moedaDestino}
          moeda={moedaDestino} 
        />
      </main>
      
      <footer className="app-footer">
        <p>Dados fornecidos por Frankfurter API | Notícias via GNews API</p>
      </footer>
    </div>
  );
}

export default App;