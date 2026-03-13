import React, { useState, useEffect } from "react";
import useFetchData from "../hooks/useFetchData";

function Dropdown() {
  const [exchangeRateName, setExchangeRateName] = useState();

  const exchangeRates = useFetchData(
    "https://api.coingecko.com/api/v3/exchange_rates"
  );
  const rates = exchangeRates?.rates || {};

  const handleRateSelection = (e) => {
    const key = e.target.value
    setExchangeRateName(data);
  };
  return (
    <div className="exchange-rate-content">
      <select
        value={exchangeRateName}
        onChange={handleRateSelection}
        className="rate-list"
        placeholder="Select Rate"
      >
        <option>
        {Object.keys(rates).map((key) => (
          <option onClick={handleRateSelection} key={key}>
            {rates[key].name}
          </option>
        ))}
      </select>

      <table>
        <tr>
          <td>Name</td>
          <td>unit</td>
        </tr>
        <tr>
          <td>{exchangeRateName}</td>
          <td>{}</td>
        </tr>
      </table>
    </div>
  );
}

export default Dropdown;
