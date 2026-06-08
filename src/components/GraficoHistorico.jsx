import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { getHistorico } from '../services/apiMoedas';
import LoadingSpinner from './LoadingSpinner';

const GraficoHistorico = ({ moedaOrigem, moedaDestino, dias = 30 }) => {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const carregarHistorico = async () => {
      if (!moedaOrigem || !moedaDestino) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const historico = await getHistorico(moedaOrigem, moedaDestino, dias);
        setDados(historico);
      } catch (err) {
        setError(err.message);
        setDados([]);
      } finally {
        setLoading(false);
      }
    };
    
    carregarHistorico();
  }, [moedaOrigem, moedaDestino, dias]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-date">{label}</p>
          <p className="tooltip-value">
            {payload[0].value.toFixed(4)} {moedaDestino}
          </p>
          <p className="tooltip-rate">
            1 {moedaOrigem} = {payload[0].value.toFixed(4)} {moedaDestino}
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) return <LoadingSpinner />;
  
  if (error) {
    return (
      <div className="error-message">
        ⚠️ {error}
      </div>
    );
  }
  
  if (dados.length === 0) {
    return (
      <div className="sem-dados">
        Nenhum dado histórico disponível
      </div>
    );
  }

  return (
    <div className="grafico">
      <h3>Variação {moedaOrigem}/{moedaDestino} - Últimos {dias} dias</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={dados} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tickFormatter={formatDate} />
          <YAxis 
            domain={['auto', 'auto']}
            tickFormatter={(value) => value.toFixed(4)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#3498db"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 8 }}
            name={`${moedaDestino}`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraficoHistorico;