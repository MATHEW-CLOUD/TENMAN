import Icon from '@/components/ui/AppIcon';

interface Invoice {
  id: string;
  tenantName: string;
  propertyName: string;
  unitNumber: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  invoiceNumber: string;
  description: string;
}

interface PendingInvoicesTableProps {
  invoices: Invoice[];
  onInitiatePayment: (invoice: Invoice) => void;
  onViewDetails: (invoice: Invoice) => void;
}

export default function PendingInvoicesTable({
  invoices,
  onInitiatePayment,
  onViewDetails,
}: PendingInvoicesTableProps) {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'paid':
        return {
          label: 'Paid',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          icon: 'CheckCircleIcon',
        };
      case 'overdue':
        return {
          label: 'Overdue',
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          icon: 'ExclamationCircleIcon',
        };
      default:
        return {
          label: 'Pending',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          icon: 'ClockIcon',
        };
    }
  };

  const isOverdue = (dueDate: string): boolean => {
    return new Date(dueDate) < new Date() && invoices.find(inv => inv.dueDate === dueDate)?.status !== 'paid';
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-sm border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-1">Pending Invoices</h2>
            <p className="text-sm text-muted-foreground caption">
              Manage and track payment status for all invoices
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth flex items-center gap-2">
              <Icon name="FunnelIcon" size={20} />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth flex items-center gap-2">
              <Icon name="DocumentTextIcon" size={20} />
              <span className="hidden sm:inline">Generate Invoice</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Invoice #
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Tenant
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Property/Unit
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Amount
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Due Date
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.map((invoice) => {
              const statusConfig = getStatusConfig(invoice.status);
              return (
                <tr key={invoice.id} className="hover:bg-muted/30 transition-smooth">
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground data-text">
                      {invoice.invoiceNumber}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{invoice.tenantName}</p>
                      <p className="text-xs text-muted-foreground caption">
                        {invoice.description}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-foreground">{invoice.propertyName}</p>
                      <p className="text-xs text-muted-foreground caption">
                        Unit {invoice.unitNumber}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-foreground">
                      {formatCurrency(invoice.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-foreground">{formatDate(invoice.dueDate)}</p>
                      {isOverdue(invoice.dueDate) && (
                        <p className="text-xs text-error caption">Late by 5 days</p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}
                    >
                      <Icon name={statusConfig.icon as any} size={14} />
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onViewDetails(invoice)}
                        className="p-2 hover:bg-muted rounded-lg transition-smooth"
                        aria-label="View details"
                      >
                        <Icon name="EyeIcon" size={18} className="text-muted-foreground" />
                      </button>
                      {invoice.status !== 'paid' && (
                        <button
                          onClick={() => onInitiatePayment(invoice)}
                          className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth text-sm font-medium"
                        >
                          Collect Payment
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden divide-y divide-border">
        {invoices.map((invoice) => {
          const statusConfig = getStatusConfig(invoice.status);
          return (
            <div key={invoice.id} className="p-4 hover:bg-muted/30 transition-smooth">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground mb-1">
                    {invoice.tenantName}
                  </p>
                  <p className="text-xs text-muted-foreground caption mb-1">
                    {invoice.propertyName} - Unit {invoice.unitNumber}
                  </p>
                  <p className="text-xs text-muted-foreground caption data-text">
                    {invoice.invoiceNumber}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}
                >
                  <Icon name={statusConfig.icon as any} size={12} />
                  {statusConfig.label}
                </span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Amount Due</p>
                  <p className="text-lg font-semibold text-foreground">
                    {formatCurrency(invoice.amount)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground caption mb-1">Due Date</p>
                  <p className="text-sm text-foreground">{formatDate(invoice.dueDate)}</p>
                  {isOverdue(invoice.dueDate) && (
                    <p className="text-xs text-error caption">Late by 5 days</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onViewDetails(invoice)}
                  className="flex-1 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth text-sm font-medium"
                >
                  View Details
                </button>
                {invoice.status !== 'paid' && (
                  <button
                    onClick={() => onInitiatePayment(invoice)}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth text-sm font-medium"
                  >
                    Collect Payment
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}