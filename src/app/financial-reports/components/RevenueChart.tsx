'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ChartData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

interface RevenueChartProps {
  data: ChartData[];
}

const RevenueChart = ({ data }: RevenueChartProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Revenue Trends</h3>
            <p className="text-sm text-muted-foreground caption">Monthly income and expense analysis</p>
          </div>
        </div>
        <div className="h-80 flex items-center justify-center bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">Loading chart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Revenue Trends</h3>
          <p className="text-sm text-muted-foreground caption">Monthly income and expense analysis</p>
        </div>
      </div>
      <div className="h-80" aria-label="Revenue Trends Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#ddd' }}
            />
            <YAxis 
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#ddd' }}
              tickFormatter={(value) => `KES ${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '12px'
              }}
              formatter={(value: number) => `KES ${value.toLocaleString()}`}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar dataKey="revenue" fill="#2E7D32" name="Revenue" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#C62828" name="Expenses" radius={[4, 4, 0, 0]} />
            <Bar dataKey="profit" fill="#1B5E20" name="Net Profit" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;