import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Transaction {
  id: string;
  transactionId: string;
  tenantName: string;
  tenantAvatar?: string;
  propertyName: string;
  unitNumber: string;
  amount: number;
  paymentMethod: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  receiptNumber: string;
  description: string;
  vatAmount: number;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
  onViewReceipt: (transaction: Transaction) => void;
  onDownloadReceipt: (transaction: Transaction) => void;
}

export default function TransactionHistory({
  transactions,
  onViewReceipt,
  onDownloadReceipt,
}: TransactionHistoryProps) {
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
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case 'mpesa': case'm-pesa':
        return 'DevicePhoneMobileIcon';
      case 'airtel': case'airtel money':
        return 'DevicePhoneMobileIcon';
      case 'tkash': case't-kash':
        return 'DevicePhoneMobileIcon';
      case 'bank': case'bank transfer':
        return 'BuildingLibraryIcon';
      default:
        return 'CreditCardIcon';
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          icon: 'CheckCircleIcon',
        };
      case 'pending':
        return {
          label: 'Pending',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          icon: 'ClockIcon',
        };
      case 'failed':
        return {
          label: 'Failed',
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          icon: 'XCircleIcon',
        };
      default:
        return {
          label: status,
          bgColor: 'bg-muted',
          textColor: 'text-muted-foreground',
          icon: 'QuestionMarkCircleIcon',
        };
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-sm border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-1">Transaction History</h2>
            <p className="text-sm text-muted-foreground caption">
              View and manage all payment transactions
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth flex items-center gap-2">
              <Icon name="FunnelIcon" size={20} />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth flex items-center gap-2">
              <Icon name="ArrowDownTrayIcon" size={20} />
              <span className="hidden sm:inline">Export</span>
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
                Transaction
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
                Payment Method
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Date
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
            {transactions.map((transaction) => {
              const statusConfig = getStatusConfig(transaction.status);
              return (
                <tr key={transaction.id} className="hover:bg-muted/30 transition-smooth">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground data-text">
                        {transaction.transactionId}
                      </p>
                      <p className="text-xs text-muted-foreground caption">
                        {transaction.description}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {transaction.tenantAvatar ? (
                        <AppImage
                          src={transaction.tenantAvatar}
                          alt={`Profile photo of ${transaction.tenantName}`}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">
                            {transaction.tenantName.split(' ').map(n => n[0]).join('').toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span className="text-sm font-medium text-foreground">
                        {transaction.tenantName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-foreground">{transaction.propertyName}</p>
                      <p className="text-xs text-muted-foreground caption">
                        Unit {transaction.unitNumber}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground caption">
                        VAT: {formatCurrency(transaction.vatAmount)}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Icon
                        name={getPaymentMethodIcon(transaction.paymentMethod) as any}
                        size={20}
                        className="text-muted-foreground"
                      />
                      <span className="text-sm text-foreground">{transaction.paymentMethod}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground">{formatDate(transaction.date)}</span>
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
                        onClick={() => onViewReceipt(transaction)}
                        className="p-2 hover:bg-muted rounded-lg transition-smooth"
                        aria-label="View receipt"
                      >
                        <Icon name="EyeIcon" size={18} className="text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => onDownloadReceipt(transaction)}
                        className="p-2 hover:bg-muted rounded-lg transition-smooth"
                        aria-label="Download receipt"
                      >
                        <Icon name="ArrowDownTrayIcon" size={18} className="text-muted-foreground" />
                      </button>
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
        {transactions.map((transaction) => {
          const statusConfig = getStatusConfig(transaction.status);
          return (
            <div key={transaction.id} className="p-4 hover:bg-muted/30 transition-smooth">
              <div className="flex items-start gap-3 mb-3">
                {transaction.tenantAvatar ? (
                  <AppImage
                    src={transaction.tenantAvatar}
                    alt={`Profile photo of ${transaction.tenantName}`}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">
                      {transaction.tenantName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground mb-1">
                    {transaction.tenantName}
                  </p>
                  <p className="text-xs text-muted-foreground caption mb-1">
                    {transaction.propertyName} - Unit {transaction.unitNumber}
                  </p>
                  <p className="text-xs text-muted-foreground caption data-text">
                    {transaction.transactionId}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor} flex-shrink-0`}
                >
                  <Icon name={statusConfig.icon as any} size={12} />
                  {statusConfig.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Amount</p>
                  <p className="text-base font-semibold text-foreground">
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground caption">
                    VAT: {formatCurrency(transaction.vatAmount)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Payment Method</p>
                  <div className="flex items-center gap-2">
                    <Icon
                      name={getPaymentMethodIcon(transaction.paymentMethod) as any}
                      size={16}
                      className="text-muted-foreground"
                    />
                    <span className="text-sm text-foreground">{transaction.paymentMethod}</span>
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <p className="text-xs text-muted-foreground caption mb-1">Date</p>
                <p className="text-sm text-foreground">{formatDate(transaction.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onViewReceipt(transaction)}
                  className="flex-1 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="EyeIcon" size={18} />
                  View Receipt
                </button>
                <button
                  onClick={() => onDownloadReceipt(transaction)}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="ArrowDownTrayIcon" size={18} />
                  Download
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}