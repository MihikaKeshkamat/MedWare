import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function BP_chart({ chartData }) {
  // Destructure the data coming from props
  const { low, date, high } = chartData;

  // Chart configuration options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#333",
          font: {
            size: 12,
            weight: "500",
          },
        },
      },
      title: {
        display: true,
        text: "Blood Pressure Levels (mmHg)",
        color: "#222",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },
    scales: {
      y: {
        type: "linear",
        display: false,
      },
      y1: {
        type: "linear",
        display: true,
        position: "left",
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: "#555",
          stepSize: 20,
        },
      },
      x: {
        ticks: {
          color: "#555",
          maxRotation: 0,
          minRotation: 0,
        },
      },
    },
  };

  // Define the chart data
  const data = {
    labels: date,
    datasets: [
      {
        label: "Low (Diastolic)",
        data: low,
        backgroundColor: "rgba(252, 99, 255, 0.7)",
        yAxisID: "y1",
        barPercentage: 0.6, // Adjust the bar width
        borderRadius: 10, // Rounded corners
      },
      {
        label: "High (Systolic)",
        data: high,
        backgroundColor: "rgba(99, 99, 255, 0.7)",
        yAxisID: "y1",
        barPercentage: 0.6,
        borderRadius: 10,
      },
    ],
  };

  // Render the chart
  return (
    <div className="w-full h-80 md:h-96 bg-white p-4 rounded-xl shadow-md">
      <Bar options={options} data={data} />
    </div>
  );
}
