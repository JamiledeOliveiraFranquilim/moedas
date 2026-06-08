import axios from 'axios';

const API_BASE = 'https://api.frankfurter.dev/v1';

// Busca lista de moedas disponíveis
export const getMoedas = async () => {
  try {
    const response = await axios.get(`${API_BASE}/currencies`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar moedas:', error);
    throw new Error('Não foi possível carregar a lista de moedas');
  }
};

// Busca cotação atual
export const getCotacao = async (base, target, amount = 1) => {
  try {
    const response = await axios.get(
      `${API_BASE}/latest?base=${base}&symbols=${target}`
    );
    const rate = response.data.rates[target];
    return {
      rate,
      converted: amount * rate,
      date: response.data.date
    };
  } catch (error) {
    console.error('Erro ao buscar cotação:', error);
    throw new Error('Não foi possível obter a cotação atual');
  }
};

// Busca histórico para o gráfico (últimos N dias)
export const getHistorico = async (base, target, days = 7) => {
  try {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - days);
    
    const start = startDate.toISOString().split('T')[0];
    const end = endDate.toISOString().split('T')[0];
    
    const response = await axios.get(
      `${API_BASE}/${start}..${end}?base=${base}&symbols=${target}`
    );
    
    // Transforma os dados para o formato do gráfico
    const historicalData = Object.entries(response.data.rates).map(([date, rates]) => ({
      date,
      value: rates[target]
    }));
    
    return historicalData.sort((a, b) => new Date(a.date) - new Date(b.date));
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    throw new Error('Não foi possível carregar o histórico de cotações');
  }
};