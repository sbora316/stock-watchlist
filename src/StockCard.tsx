import { useState, useEffect } from "react";
import StockCharts from "./StockCharts";
import type { StockQuote } from "./types";

const StockCard = ({ symbol }: { symbol: string }) => {
  const [stockData, setStockData] = useState<StockQuote | null>(null);
  const apikey = import.meta.env.VITE_API_KEY;
  const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apikey}`;

  useEffect(() => {
    const getStockData = async () => {
      if (!symbol) {
        return;
      }
      try {
        const response = await fetch(url);
        const data = await response.json();
        const formattedData: StockQuote = {
          symbol: symbol,
          price: data.c,
          change: data.d,
          percentChange: data.dp,
          high: data.h,
          low: data.l,
        };
        setStockData(formattedData);
      } catch (err) {
        console.error(err);
      }
    };

    getStockData();
  }, [symbol, url]);
  stockData;
  if (!stockData) {
    return;
  } else {
    return (
      <tr key={stockData.symbol}>
        <td>{stockData.symbol}</td>
        <td>{stockData.price}</td>
        <td
          className={
            stockData.percentChange < 0 ? "text-red-800" : "text-green-800"
          }
        >
          {stockData.percentChange.toFixed(2)}%
        </td>
        <td>
          <StockCharts
            low={stockData.low}
            high={stockData.high}
            percentChange={stockData.percentChange}
          />
        </td>
        <td>{stockData.high}</td>
        <td>{stockData.low}</td>
      </tr>
    );
  }
};
export default StockCard;
