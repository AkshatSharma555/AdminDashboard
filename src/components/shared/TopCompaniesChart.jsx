// src/components/shared/TopCompaniesChart.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TopCompaniesChart = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Recruiting Companies</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart layout="vertical" data={data} margin={{ top: 5, right: 20, left: 50, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="company" />
          <Tooltip />
          <Legend />
          <Bar dataKey="jobs" fill="#14B8A6" name="Active Jobs" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopCompaniesChart;