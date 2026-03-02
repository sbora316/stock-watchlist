import { useState, useEffect } from "react";
import { LineChart, Line, YAxis } from "recharts";

const StockCharts = ({
  high,
  low,
  percentChange,
}: {
  high: number;
  low: number;
  percentChange: number;
}) => {
  const [chartData, setChartData] = useState<{ price: number }[]>([]);
  const strokeColor = percentChange > 0 ? "#016630" : "#9f0712";

  useEffect(() => {
    // Generate 10 random data points
    const generateMockData = () => {
      const data = [];
      for (let i = 0; i < 10; i++) {
        // Generates a random number between low and high
        const randomPrice = Math.floor(Math.random() * (high - low + 1) + low);
        data.push({ price: randomPrice });
      }
      setChartData(data);
    };

    generateMockData();
  }, [low, high]); // Regenerates if the symbol or range changes

  return (
    <div>
      <LineChart width={100} height={30} data={chartData}>
        <YAxis domain={["dataMin", "dataMax"]} hide />
        <Line
          type="monotone"
          dataKey="price"
          stroke={strokeColor}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </div>
  );
};

export default StockCharts;
