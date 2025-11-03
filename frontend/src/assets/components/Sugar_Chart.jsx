import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

export default function SugarChart({ chartData }) {
  if (!chartData) return null;

  const { before = [], after = [], date = [] } = chartData;

  // Register Chart.js components
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    stacked: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#374151", // Tailwind gray-700
        },
      },
      title: {
        display: true,
        text: "Glucose Levels (Before & After Breakfast)",
        color: "#111827",
        font: {
          size: 16,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        type: "linear",
        display: true,
        position: "left",
        grid: {
          display: true,
          color: "rgba(200,200,200,0.2)",
        },
        title: {
          display: true,
          text: "mg/dL",
          color: "#374151",
        },
      },
      x: {
        ticks: {
          color: "#4B5563",
        },
        grid: {
          display: false,
        },
      },
    },
    elements: {
      line: {
        tension: 0.4, // smooth curve
      },
      point: {
        radius: 4,
        hoverRadius: 6,
      },
    },
  };

  const data = {
    labels: date.map((d) => d.slice(0, 10)), // format date
    datasets: [
      {
        label: "Before Breakfast",
        data: before,
        borderColor: "rgba(84, 18, 255, 0.8)",
        backgroundColor: "rgba(84, 18, 255, 0.1)",
        yAxisID: "y",
      },
      {
        label: "After Breakfast",
        data: after,
        borderColor: "rgba(0, 205, 145, 0.8)",
        backgroundColor: "rgba(0, 205, 145, 0.1)",
        yAxisID: "y",
      },
    ],
  };

  return (
    <div className="w-full h-80 bg-white rounded-md shadow-md p-3">
      <Line options={options} data={data} />
    </div>
  );
}
