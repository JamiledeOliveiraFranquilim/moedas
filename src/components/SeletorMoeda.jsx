import './SeletorMoeda.css';

const SeletorMoeda = ({ label, value, onChange, moedas, disabled }) => {
  if (!moedas || Object.keys(moedas).length === 0) return null;
  
  return (
    <div className="seletor-moeda">
      <label>{label}</label>
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
        disabled={disabled}
      >
        {Object.entries(moedas).map(([code, name]) => (
          <option key={code} value={code}>
            {code} - {name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SeletorMoeda;