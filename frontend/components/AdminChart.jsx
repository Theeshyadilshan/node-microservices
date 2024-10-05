'use client'
import { Chart,registerables } from 'chart.js';
import React from 'react'
import {  Line } from 'react-chartjs-2'

export default function AdminChart({chartVisitors}) {
  Chart.register(...registerables);
  const data = {
    labels: chartVisitors.labels,
    datasets: [
      {
        label: "Total Visitors",
        data: chartVisitors.data,
        fill: true,
        backgroundColor: "rgba(251,146,60,0.2)",
        borderColor: "rgb(251 146 60)"
      },
    ]
  };
  return (
    <div>
      <Line data={data} />
    </div>
  )
}
