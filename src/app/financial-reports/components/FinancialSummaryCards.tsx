import Icon from '@/components/ui/AppIcon';

interface SummaryMetric {
  label: string;
  value: string;
  change: number;
  icon: string;
  color: string;
}

interface FinancialSummaryCardsProps {
  metrics: SummaryMetric[];
}

const FinancialSummaryCards = ({ metrics }: FinancialSummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-warm-md transition-smooth"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric.color}`}>
              <Icon name={metric.icon as any} size={24} className="text-white" />
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              metric.change >= 0
                ? 'bg-success/10 text-success' :'bg-error/10 text-error'
            }`}>
              <Icon 
                name={metric.change >= 0 ? 'ArrowUpIcon' : 'ArrowDownIcon'} 
                size={12}
              />
              <span>{Math.abs(metric.change)}%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1 caption">{metric.label}</p>
          <p className="text-2xl font-semibold data-text">{metric.value}</p>
        </div>
      ))}
    </div>
  );
};

export default FinancialSummaryCards;