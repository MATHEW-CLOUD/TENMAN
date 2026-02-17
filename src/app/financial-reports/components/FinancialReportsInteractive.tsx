'use client';

import { useState, useEffect } from 'react';
import ReportSelector from './ReportSelector';
import DateRangePicker from './DateRangePicker';
import PropertyFilter from './PropertyFilter';
import FinancialSummaryCards from './FinancialSummaryCards';
import RevenueChart from './RevenueChart';
import ExpenseBreakdownChart from './ExpenseBreakdownChart';
import OccupancyChart from './OccupancyChart';
import TransactionTable from './TransactionTable';

interface Property {
  id: string;
  name: string;
  type: string;
  units: number;
}

interface DateRange {
  startDate: string;
  endDate: string;
}

interface SummaryMetric {
  label: string;
  value: string;
  change: number;
  icon: string;
  color: string;
}

interface ChartData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

interface ExpenseData {
  category: string;
  amount: number;
  percentage: number;
}

interface OccupancyData {
  month: string;
  occupancyRate: number;
  vacancyRate: number;
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  property: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  vatAmount: number;
}

const FinancialReportsInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedReport, setSelectedReport] = useState('income-statement');
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '2026-01-01',
    endDate: '2026-01-21'
  });
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockProperties: Property[] = [
    { id: '1', name: 'Kilimani Heights', type: 'Residential', units: 24 },
    { id: '2', name: 'Westlands Plaza', type: 'Commercial', units: 12 },
    { id: '3', name: 'Karen Gardens', type: 'Residential', units: 18 },
    { id: '4', name: 'Parklands Towers', type: 'Mixed Use', units: 30 }
  ];

  const summaryMetrics: SummaryMetric[] = [
    {
      label: 'Total Income',
      value: 'KES 4,850,000',
      change: 12.5,
      icon: 'ArrowTrendingUpIcon',
      color: 'bg-success'
    },
    {
      label: 'Operating Expenses',
      value: 'KES 1,920,000',
      change: -5.3,
      icon: 'ArrowTrendingDownIcon',
      color: 'bg-error'
    },
    {
      label: 'Net Profit',
      value: 'KES 2,930,000',
      change: 18.7,
      icon: 'CurrencyDollarIcon',
      color: 'bg-primary'
    },
    {
      label: 'Tax Obligations (16% VAT)',
      value: 'KES 468,800',
      change: 12.5,
      icon: 'DocumentTextIcon',
      color: 'bg-warning'
    }
  ];

  const revenueChartData: ChartData[] = [
    { month: 'Jul', revenue: 650000, expenses: 280000, profit: 370000 },
    { month: 'Aug', revenue: 720000, expenses: 310000, profit: 410000 },
    { month: 'Sep', revenue: 680000, expenses: 295000, profit: 385000 },
    { month: 'Oct', revenue: 750000, expenses: 320000, profit: 430000 },
    { month: 'Nov', revenue: 820000, expenses: 340000, profit: 480000 },
    { month: 'Dec', revenue: 890000, expenses: 375000, profit: 515000 },
    { month: 'Jan', revenue: 850000, expenses: 360000, profit: 490000 }
  ];

  const expenseBreakdownData: ExpenseData[] = [
    { category: 'Maintenance', amount: 580000, percentage: 30 },
    { category: 'Utilities', amount: 386000, percentage: 20 },
    { category: 'Staff Salaries', amount: 483000, percentage: 25 },
    { category: 'Property Tax', amount: 193000, percentage: 10 },
    { category: 'Insurance', amount: 154000, percentage: 8 },
    { category: 'Other', amount: 134000, percentage: 7 }
  ];

  const occupancyChartData: OccupancyData[] = [
    { month: 'Jul', occupancyRate: 92, vacancyRate: 8 },
    { month: 'Aug', occupancyRate: 94, vacancyRate: 6 },
    { month: 'Sep', occupancyRate: 91, vacancyRate: 9 },
    { month: 'Oct', occupancyRate: 95, vacancyRate: 5 },
    { month: 'Nov', occupancyRate: 96, vacancyRate: 4 },
    { month: 'Dec', occupancyRate: 98, vacancyRate: 2 },
    { month: 'Jan', occupancyRate: 97, vacancyRate: 3 }
  ];

  const mockTransactions: Transaction[] = [
    {
      id: '1',
      date: '2026-01-20',
      description: 'Rent Payment - Unit 2A',
      property: 'Kilimani Heights',
      category: 'Rent Income',
      amount: 85000,
      type: 'income',
      vatAmount: 13600
    },
    {
      id: '2',
      date: '2026-01-19',
      description: 'Plumbing Repair - Unit 5B',
      property: 'Westlands Plaza',
      category: 'Maintenance',
      amount: 12500,
      type: 'expense',
      vatAmount: 2000
    },
    {
      id: '3',
      date: '2026-01-18',
      description: 'Electricity Bill - January',
      property: 'Karen Gardens',
      category: 'Utilities',
      amount: 45000,
      type: 'expense',
      vatAmount: 7200
    },
    {
      id: '4',
      date: '2026-01-17',
      description: 'Rent Payment - Unit 12C',
      property: 'Parklands Towers',
      category: 'Rent Income',
      amount: 120000,
      type: 'income',
      vatAmount: 19200
    },
    {
      id: '5',
      date: '2026-01-16',
      description: 'Security Services - January',
      property: 'Kilimani Heights',
      category: 'Staff Salaries',
      amount: 35000,
      type: 'expense',
      vatAmount: 5600
    },
    {
      id: '6',
      date: '2026-01-15',
      description: 'Parking Fee - Monthly',
      property: 'Westlands Plaza',
      category: 'Parking Income',
      amount: 15000,
      type: 'income',
      vatAmount: 2400
    },
    {
      id: '7',
      date: '2026-01-14',
      description: 'Property Insurance Premium',
      property: 'Karen Gardens',
      category: 'Insurance',
      amount: 28000,
      type: 'expense',
      vatAmount: 4480
    },
    {
      id: '8',
      date: '2026-01-13',
      description: 'Rent Payment - Unit 8D',
      property: 'Parklands Towers',
      category: 'Rent Income',
      amount: 95000,
      type: 'income',
      vatAmount: 15200
    }
  ];

  const handleExport = (format: 'excel' | 'pdf') => {
    if (!isHydrated) return;
    alert(`Exporting report as ${format.toUpperCase()}...\n\nThis would download the financial report in ${format} format with all transaction details, charts, and KRA-compliant tax calculations.`);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded-lg w-1/3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-muted rounded-lg" />
              ))}
            </div>
            <div className="h-96 bg-muted rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <ReportSelector
              selectedReport={selectedReport}
              onReportChange={setSelectedReport}
            />
          </div>
          <div className="flex-1">
            <DateRangePicker
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
            />
          </div>
          <div className="flex-1">
            <PropertyFilter
              properties={mockProperties}
              selectedProperties={selectedProperties}
              onPropertyChange={setSelectedProperties}
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <FinancialSummaryCards metrics={summaryMetrics} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueChartData} />
        <ExpenseBreakdownChart data={expenseBreakdownData} />
      </div>

      {/* Occupancy Chart */}
      <OccupancyChart data={occupancyChartData} />

      {/* Transaction Table */}
      <TransactionTable
        transactions={mockTransactions}
        onExport={handleExport}
      />

      {/* KRA Compliance Notice */}
      <div className="bg-warning/10 border border-warning/30 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-warning">
              <path
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-warning mb-2">KRA Tax Compliance</h4>
            <p className="text-sm text-muted-foreground mb-3">
              All financial reports include 16% VAT calculations as per Kenyan tax regulations. Ensure timely submission of tax returns to Kenya Revenue Authority (KRA) to avoid penalties.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 bg-warning/20 text-warning rounded-full text-xs font-medium">
                KRA PIN Required
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-warning/20 text-warning rounded-full text-xs font-medium">
                16% VAT Applied
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-warning/20 text-warning rounded-full text-xs font-medium">
                Monthly Returns Due
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialReportsInteractive;