'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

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

interface TransactionTableProps {
  transactions: Transaction[];
  onExport: (format: 'excel' | 'pdf') => void;
}

const TransactionTable = ({ transactions, onExport }: TransactionTableProps) => {
  const [sortField, setSortField] = useState<keyof Transaction>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Transaction Details</h3>
            <p className="text-sm text-muted-foreground caption">
              {sortedTransactions.length} transactions
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Icon 
                name="MagnifyingGlassIcon" 
                size={20} 
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onExport('excel')}
                className="flex items-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-lg hover:bg-success/90 transition-smooth text-sm font-medium"
              >
                <Icon name="DocumentArrowDownIcon" size={20} />
                <span className="hidden sm:inline">Excel</span>
              </button>
              <button
                onClick={() => onExport('pdf')}
                className="flex items-center gap-2 px-4 py-2 bg-error text-error-foreground rounded-lg hover:bg-error/90 transition-smooth text-sm font-medium"
              >
                <Icon name="DocumentTextIcon" size={20} />
                <span className="hidden sm:inline">PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-3">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Date
                  <Icon 
                    name={sortField === 'date' && sortDirection === 'asc' ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
                    size={16}
                  />
                </button>
              </th>
              <th className="text-left px-6 py-3">
                <button
                  onClick={() => handleSort('description')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Description
                  <Icon 
                    name={sortField === 'description' && sortDirection === 'asc' ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
                    size={16}
                  />
                </button>
              </th>
              <th className="text-left px-6 py-3">
                <button
                  onClick={() => handleSort('property')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Property
                  <Icon 
                    name={sortField === 'property' && sortDirection === 'asc' ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
                    size={16}
                  />
                </button>
              </th>
              <th className="text-left px-6 py-3">
                <span className="text-sm font-semibold text-muted-foreground">Category</span>
              </th>
              <th className="text-right px-6 py-3">
                <span className="text-sm font-semibold text-muted-foreground">VAT (16%)</span>
              </th>
              <th className="text-right px-6 py-3">
                <button
                  onClick={() => handleSort('amount')}
                  className="flex items-center gap-2 ml-auto text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Amount
                  <Icon 
                    name={sortField === 'amount' && sortDirection === 'asc' ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
                    size={16}
                  />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-muted/30 transition-smooth">
                <td className="px-6 py-4">
                  <span className="text-sm caption">{formatDate(transaction.date)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium">{transaction.description}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-muted-foreground">{transaction.property}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    transaction.type === 'income' ?'bg-success/10 text-success' :'bg-error/10 text-error'
                  }`}>
                    {transaction.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm text-muted-foreground data-text">
                    KES {transaction.vatAmount.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`text-sm font-semibold data-text ${
                    transaction.type === 'income' ? 'text-success' : 'text-error'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}KES {transaction.amount.toLocaleString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden divide-y divide-border">
        {sortedTransactions.map((transaction) => (
          <div key={transaction.id} className="p-4 hover:bg-muted/30 transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <p className="font-medium text-sm mb-1">{transaction.description}</p>
                <p className="text-xs text-muted-foreground caption">{formatDate(transaction.date)}</p>
              </div>
              <span className={`text-sm font-semibold data-text ${
                transaction.type === 'income' ? 'text-success' : 'text-error'
              }`}>
                {transaction.type === 'income' ? '+' : '-'}KES {transaction.amount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">{transaction.property}</span>
                <span className={`px-2 py-1 rounded-full font-medium ${
                  transaction.type === 'income' ?'bg-success/10 text-success' :'bg-error/10 text-error'
                }`}>
                  {transaction.category}
                </span>
              </div>
              <span className="text-muted-foreground caption">
                VAT: KES {transaction.vatAmount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {sortedTransactions.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="DocumentTextIcon" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No transactions found</p>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;