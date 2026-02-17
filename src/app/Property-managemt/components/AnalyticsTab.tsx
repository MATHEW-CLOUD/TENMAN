'use client';

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '@/components/ui/AppIcon';

interface AnalyticsData {
  occupancyTrend: Array<{
    month: string;
    occupancy: number;
    revenue: number;
  }>;
  revenueByType: Array<{
    type: string;
    revenue: number;
  }>;
  maintenanceCosts: Array<{
    month: string;
    cost: number;
  }>;
}

interface AnalyticsTabProps {
  data: AnalyticsData;
}

export default function AnalyticsTab({ data }: AnalyticsTabProps) {
  const COLORS = ['#1B5E20', '#2E7D32', '#388E3C', '#4CAF50', '#66BB6A', '#81C784'];

  const totalRevenue = data.occupancyTrend.reduce((sum, item) => sum + item.revenue, 0);
  const avgOccupancy = (data.occupancyTrend.reduce((sum, item) => sum + item.occupancy, 0) / data.occupancyTrend.length).toFixed(1);
  const totalMaintenance = data.maintenanceCosts.reduce((sum, item) => sum + item.cost, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CurrencyDollarIcon" size={24} className="text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Total Revenue (6M)</p>
              <p className="text-2xl font-semibold data-text">KES {totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="ChartBarIcon" size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Avg Occupancy (6M)</p>
              <p className="text-2xl font-semibold data-text">{avgOccupancy}%</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="WrenchScrewdriverIcon" size={24} className="text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Maintenance (6M)</p>
              <p className="text-2xl font-semibold data-text">KES {totalMaintenance.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Occupancy & Revenue Trend */}
      <div className="bg-card rounded-lg shadow-warm-md p-6">
        <h3 className="text-xl font-semibold mb-4">Occupancy & Revenue Trend</h3>
        <div className="w-full h-80" aria-label="Occupancy and Revenue Trend Line Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.occupancyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="month" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="left" stroke="#1B5E20" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#C62828" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #ddd', 
                  borderRadius: '8px',
                  fontSize: '14px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="occupancy" 
                stroke="#1B5E20" 
                strokeWidth={2}
                name="Occupancy (%)"
                dot={{ fill: '#1B5E20', r: 4 }}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="revenue" 
                stroke="#C62828" 
                strokeWidth={2}
                name="Revenue (KES)"
                dot={{ fill: '#C62828', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Unit Type */}
        <div className="bg-card rounded-lg shadow-warm-md p-6">
          <h3 className="text-xl font-semibold mb-4">Revenue by Unit Type</h3>
          <div className="w-full h-80" aria-label="Revenue by Unit Type Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.revenueByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ type, percent }) => `${type}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {data.revenueByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #ddd', 
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  formatter={(value: number) => `KES ${value.toLocaleString()}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Maintenance Costs */}
        <div className="bg-card rounded-lg shadow-warm-md p-6">
          <h3 className="text-xl font-semibold mb-4">Maintenance Costs</h3>
          <div className="w-full h-80" aria-label="Maintenance Costs Bar Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.maintenanceCosts}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis dataKey="month" stroke="#666" style={{ fontSize: '12px' }} />
                <YAxis stroke="#666" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #ddd', 
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  formatter={(value: number) => `KES ${value.toLocaleString()}`}
                />
                <Legend wrapperStyle={{ fontSize: '14px' }} />
                <Bar dataKey="cost" fill="#F57C00" name="Cost (KES)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-card rounded-lg shadow-warm-md p-6">
        <h3 className="text-xl font-semibold mb-4">Key Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-success/5 rounded-lg">
            <Icon name="TrendingUpIcon" size={24} className="text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-success">Positive Trend</p>
              <p className="text-sm text-muted-foreground">Occupancy rate increased by 8% over the last 6 months</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg">
            <Icon name="ChartBarIcon" size={24} className="text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-primary">Revenue Growth</p>
              <p className="text-sm text-muted-foreground">Monthly revenue shows consistent growth with 12% increase</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-warning/5 rounded-lg">
            <Icon name="ExclamationTriangleIcon" size={24} className="text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-warning">Maintenance Alert</p>
              <p className="text-sm text-muted-foreground">Maintenance costs peaked in March - review vendor contracts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}