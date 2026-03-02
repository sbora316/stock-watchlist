import { useState, useEffect } from "react";
import SearchBar from "./SearchBar.tsx";
import StockCard from "./StockCard.tsx";

function App() {
  const [symbols, setSymbols] = useState<string[]>(() => {
    const saved = localStorage.getItem("my-stocks");
    return saved ? JSON.parse(saved) : ["AAPL", "TSLA"];
  });

  useEffect(() => {
    localStorage.setItem("my-stocks", JSON.stringify(symbols));
  }, [symbols]);

  const handleSearch = (symbol: string) => {
    console.log("Searching for:", symbols);
    setSymbols([...symbols, symbol.toUpperCase()]);
  };

  return (
    <div className="overflow-x-auto bg-gray-800 text-white">
      <SearchBar onSearch={handleSearch} />
      <div>
        <table className="table w-full bg-grey-800 h-20 place-items-center border-collapse">
          <thead className="text-white">
            <tr>
              <th>Stock Symbol</th>
              <th>Stock Price</th>
              <th>Percent Change%</th>
              <th>Chart</th>
              <th>High</th>
              <th>low</th>
            </tr>
          </thead>
          <tbody>
            {symbols.map((s) => (
              <StockCard key={s} symbol={s} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
