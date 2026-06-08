import { useState, useEffect, useCallback } from 'react';
import { getCotacao } from '../services/apiMoedas';
import SeletorMoeda from './SeletorMoeda';
import LoadingSpinner from './LoadingSpinner';
import './ConversosMoedas.css';

const ConversorMoedas = ({ moedas, moedaOrigem, moedaDestino, onConversaoChange }) => {
  const [valor, setValor] = useState(1);
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [taxa, setTaxa] = useState(null);

  const buscarCotacao = useCallback(async () => {
    if (!moedaOrigem || !moedaDestino || !moedas[moedaOrigem] || !moedas[moedaDestino]) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await getCotacao(moedaOrigem, moedaDestino, valor);
      setTaxa(data.rate);
      setResultado(data.converted);
      if (onConversaoChange) {
        onConversaoChange({
          origem: moedaOrigem,
          destino: moedaDestino,
          taxa: data.rate,
          valor: valor,
          resultado: data.converted
        });
      }
    } catch (err) {
      setError(err.message);
      setResultado(null);
    } finally {
      setLoading(false);
    }
  }, [moedaOrigem, moedaDestino, valor, moedas, onConversaoChange]);

  useEffect(() => {
    buscarCotacao();
  }, [buscarCotacao]);

  const handleValorChange = (e) => {
    const novoValor = parseFloat(e.target.value) || 0;
    setValor(novoValor);
  };

  // Função para inverter as moedas - precisa receber as funções de callback do App
  const inverterMoedas = () => {
    // Esta função será chamada do App, não diretamente aqui
    if (onConversaoChange) {
      onConversaoChange({ inverter: true });
    }
  };

  return (
    <div className="conversor">
      <h2>Conversor de Moedas</h2>
      
      <div className="conversor-inputs">
        <div className="input-group">
          <label>Valor</label>
          <input
            type="number"
            value={valor}
            onChange={handleValorChange}
            min="0"
            step="0.01"
            disabled={loading}
          />
        </div>
        
        <div className="moedas-group">
          <SeletorMoeda
            label="Moeda de Origem"
            value={moedaOrigem}
            onChange={() => {}} // Será controlado pelo App
            moedas={moedas}
            disabled={loading}
          />
          
          <button onClick={inverterMoedas} className="swap-button" disabled={loading}>
            ⇄ Inverter
          </button>
          
          <SeletorMoeda
            label="Moeda de Destino"
            value={moedaDestino}
            onChange={() => {}} // Será controlado pelo App
            moedas={moedas}
            disabled={loading}
          />
        </div>
      </div>
      
      {loading && <LoadingSpinner />}
      
      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
      
      {resultado !== null && !error && !loading && (
        <div className="resultado">
          <div className="resultado-valor">
            {valor.toFixed(2)} {moedaOrigem} = 
            <strong> {resultado.toFixed(2)} {moedaDestino}</strong>
          </div>
          <div className="resultado-taxa">
            1 {moedaOrigem} = {taxa?.toFixed(4)} {moedaDestino}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversorMoedas;