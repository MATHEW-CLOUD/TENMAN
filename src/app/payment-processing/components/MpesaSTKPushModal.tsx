'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface MpesaSTKPushModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentData: {
    tenantName: string;
    amount: number;
    phoneNumber: string;
    description: string;
  } | null;
}

type PaymentStatus = 'initiating' | 'pending' | 'success' | 'failed' | 'cancelled';

export default function MpesaSTKPushModal({
  isOpen,
  onClose,
  paymentData,
}: MpesaSTKPushModalProps) {
  const [status, setStatus] = useState<PaymentStatus>('initiating');
  const [countdown, setCountdown] = useState(60);
  const [transactionId, setTransactionId] = useState('');

  useEffect(() => {
    if (isOpen && paymentData) {
      setStatus('initiating');
      setCountdown(60);
      
      // Simulate STK push initiation
      setTimeout(() => {
        setStatus('pending');
        setTransactionId(`MPX${Date.now()}`);
      }, 2000);

      // Simulate payment status polling
      const pollInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(pollInterval);
            setStatus('cancelled');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Simulate successful payment after 8 seconds
      const successTimeout = setTimeout(() => {
        clearInterval(pollInterval);
        setStatus('success');
      }, 8000);

      return () => {
        clearInterval(pollInterval);
        clearTimeout(successTimeout);
      };
    }
  }, [isOpen, paymentData]);

  if (!isOpen || !paymentData) return null;

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPhoneNumber = (phone: string): string => {
    if (phone.startsWith('254')) {
      return `+${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
    }
    return phone;
  };

  const getStatusConfig = () => {
    switch (status) {
      case 'initiating':
        return {
          icon: 'ArrowPathIcon',
          iconColor: 'text-primary',
          bgColor: 'bg-primary/10',
          title: 'Initiating Payment',
          message: 'Please wait while we connect to M-Pesa...',
          showSpinner: true,
        };
      case 'pending':
        return {
          icon: 'DevicePhoneMobileIcon',
          iconColor: 'text-warning',
          bgColor: 'bg-warning/10',
          title: 'Waiting for Confirmation',
          message: `Check your phone (${formatPhoneNumber(paymentData.phoneNumber)}) and enter your M-Pesa PIN to complete the payment.`,
          showSpinner: true,
        };
      case 'success':
        return {
          icon: 'CheckCircleIcon',
          iconColor: 'text-success',
          bgColor: 'bg-success/10',
          title: 'Payment Successful',
          message: 'The payment has been processed successfully. Receipt will be sent via SMS.',
          showSpinner: false,
        };
      case 'failed':
        return {
          icon: 'XCircleIcon',
          iconColor: 'text-error',
          bgColor: 'bg-error/10',
          title: 'Payment Failed',
          message: 'The payment could not be processed. Please try again or contact support.',
          showSpinner: false,
        };
      case 'cancelled':
        return {
          icon: 'ExclamationTriangleIcon',
          iconColor: 'text-warning',
          bgColor: 'bg-warning/10',
          title: 'Payment Cancelled',
          message: 'The payment request has timed out. Please try again.',
          showSpinner: false,
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-card rounded-lg shadow-warm-xl max-w-md w-full animate-slide-up">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">M-Pesa Payment</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
              aria-label="Close"
            >
              <Icon name="XMarkIcon" size={24} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Status Icon */}
          <div className="flex justify-center mb-6">
            <div className={`w-20 h-20 rounded-full ${statusConfig.bgColor} flex items-center justify-center relative`}>
              <Icon
                name={statusConfig.icon as any}
                size={40}
                className={`${statusConfig.iconColor} ${statusConfig.showSpinner ? 'animate-spin' : ''}`}
              />
            </div>
          </div>

          {/* Status Message */}
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {statusConfig.title}
            </h3>
            <p className="text-sm text-muted-foreground">{statusConfig.message}</p>
          </div>

          {/* Payment Details */}
          <div className="bg-muted/50 rounded-lg p-4 mb-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground caption">Tenant</span>
              <span className="text-sm font-medium text-foreground">
                {paymentData.tenantName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground caption">Amount</span>
              <span className="text-lg font-semibold text-foreground">
                {formatCurrency(paymentData.amount)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground caption">Phone Number</span>
              <span className="text-sm font-medium text-foreground data-text">
                {formatPhoneNumber(paymentData.phoneNumber)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground caption">Description</span>
              <span className="text-sm font-medium text-foreground">
                {paymentData.description}
              </span>
            </div>
            {transactionId && (
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm text-muted-foreground caption">Transaction ID</span>
                <span className="text-sm font-medium text-foreground data-text">
                  {transactionId}
                </span>
              </div>
            )}
          </div>

          {/* Countdown Timer */}
          {status === 'pending' && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <Icon name="ClockIcon" size={20} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground caption">
                Time remaining: <span className="font-semibold data-text">{countdown}s</span>
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {status === 'success' && (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth font-medium"
                >
                  Close
                </button>
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth font-medium flex items-center justify-center gap-2">
                  <Icon name="DocumentTextIcon" size={20} />
                  View Receipt
                </button>
              </>
            )}
            {(status === 'failed' || status === 'cancelled') && (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth font-medium"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth font-medium">
                  Try Again
                </button>
              </>
            )}
            {(status === 'initiating' || status === 'pending') && (
              <button
                onClick={() => setStatus('cancelled')}
                className="w-full px-4 py-3 bg-error text-error-foreground rounded-lg hover:bg-error/90 transition-smooth font-medium"
              >
                Cancel Payment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}