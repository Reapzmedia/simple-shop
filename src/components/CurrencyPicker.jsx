import { useShop } from "../context/ShopContext.jsx";

const currencies = ["USD", "PKR", "EUR", "GBP"];

function CurrencyPicker() {
  const { currency, setCurrency, loading, error } = useShop();

  if (loading) return <span className="currency">Loading rates…</span>;
  if (error) return <span className="currency">USD only</span>;

  return (
    <select
      className="currency"
      aria-label="Currency"
      value={currency}
      onChange={(event) => setCurrency(event.target.value)}
    >
      {currencies.map((code) => (
        <option key={code} value={code}>
          {code}
        </option>
      ))}
    </select>
  );
}

export default CurrencyPicker;
