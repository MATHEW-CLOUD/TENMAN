'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface OccupancyData {
  month: string;
  occupancyRate: number;
  vacancyRate: number;
}

interface OccupancyChartProps {
  data: OccupancyData[];
}

const OccupancyChart = ({ data }: OccupancyChartProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Occupancy Analysis</h3>
          <p className="text-sm text-muted-foreground caption">Monthly occupancy and vacancy trends</p>
        </div>
        <div className="h-80 flex items-center justify-center bg-muted/30 rounded-lg">
          <p className="text-muted-foreground">Loading chart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Occupancy Analysis</h3>
        <p className="text-sm text-muted-foreground caption">Monthly occupancy and vacancy trends</p>
      </div>
      <div className="h-80" aria-label="Occupancy Analysis Line Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#ddd' }}
            />
            <YAxis 
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#ddd' }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '12px'
              }}
              formatter={(value: number) => `${value}%`}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Line 
              type="monotone" 
              dataKey="occupancyRate" 
              stroke="#2E7D32" 
              strokeWidth={3}
              name="Occupancy Rate"
              dot={{ fill: '#2E7D32', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="vacancyRate" 
              stroke="#C62828" 
              strokeWidth={3}
              name="Vacancy Rate"
              dot={{ fill: '#C62828', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OccupancyChart;