'use client';

import { useState, useEffect } from 'react';
import PaymentSummaryCards from './PaymentSummaryCards';
import PendingInvoicesTable from './PendingInvoicesTable';
import PaymentInitiationPanel from './PaymentInitiationPanel';
import MpesaSTKPushModal from './MpesaSTKPushModal';
import TransactionHistory from './TransactionHistory';
import BulkPaymentProcessor from './BulkPaymentProcessor';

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

interface Tenant {
  id: string;
  name: string;
  phoneNumber: string;
  propertyName: string;
  unitNumber: string;
}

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

interface PaymentData {
  tenantId: string;
  amount: number;
  paymentMethod: string;
  phoneNumber: string;
  description: string;
}

interface BulkPaymentItem {
  id: string;
  tenantName: string;
  propertyName: string;
  unitNumber: string;
  amount: number;
  phoneNumber: string;
  status: 'pending' | 'processing' | 'success' | 'failed';
  error?: string;
}

export default function PaymentProcessingInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isMpesaModalOpen, setIsMpesaModalOpen] = useState(false);
  const [currentPaymentData, setCurrentPaymentData] = useState<{
    tenantName: string;
    amount: number;
    phoneNumber: string;
    description: string;
  } | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockSummary = {
    totalCollections: 2450000,
    outstandingAmount: 385000,
    monthlyRevenue: 2835000,
    paidInvoices: 42,
    pendingInvoices: 8,
    overdueInvoices: 3,
  };

  const mockInvoices: Invoice[] = [
    {
      id: '1',
      tenantName: 'John Kamau',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A101',
      amount: 45000,
      dueDate: '2026-01-15',
      status: 'overdue',
      invoiceNumber: 'INV-2026-001',
      description: 'January 2026 Rent',
    },
    {
      id: '2',
      tenantName: 'Mary Wanjiku',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B205',
      amount: 38000,
      dueDate: '2026-01-20',
      status: 'pending',
      invoiceNumber: 'INV-2026-002',
      description: 'January 2026 Rent',
    },
    {
      id: '3',
      tenantName: 'David Omondi',
      propertyName: 'Parklands Plaza',
      unitNumber: 'C302',
      amount: 52000,
      dueDate: '2026-01-18',
      status: 'pending',
      invoiceNumber: 'INV-2026-003',
      description: 'January 2026 Rent',
    },
    {
      id: '4',
      tenantName: 'Grace Akinyi',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A203',
      amount: 45000,
      dueDate: '2026-01-25',
      status: 'pending',
      invoiceNumber: 'INV-2026-004',
      description: 'January 2026 Rent',
    },
    {
      id: '5',
      tenantName: 'Peter Mwangi',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B108',
      amount: 38000,
      dueDate: '2026-01-12',
      status: 'overdue',
      invoiceNumber: 'INV-2026-005',
      description: 'January 2026 Rent',
    },
    {
      id: '6',
      tenantName: 'Sarah Njeri',
      propertyName: 'Parklands Plaza',
      unitNumber: 'C105',
      amount: 52000,
      dueDate: '2026-01-22',
      status: 'pending',
      invoiceNumber: 'INV-2026-006',
      description: 'January 2026 Rent',
    },
    {
      id: '7',
      tenantName: 'James Otieno',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A305',
      amount: 45000,
      dueDate: '2026-01-28',
      status: 'pending',
      invoiceNumber: 'INV-2026-007',
      description: 'January 2026 Rent',
    },
    {
      id: '8',
      tenantName: 'Lucy Wambui',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B310',
      amount: 38000,
      dueDate: '2026-01-10',
      status: 'overdue',
      invoiceNumber: 'INV-2026-008',
      description: 'January 2026 Rent',
    },
  ];

  const mockTenants: Tenant[] = [
    {
      id: '1',
      name: 'John Kamau',
      phoneNumber: '254712345678',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A101',
    },
    {
      id: '2',
      name: 'Mary Wanjiku',
      phoneNumber: '254723456789',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B205',
    },
    {
      id: '3',
      name: 'David Omondi',
      phoneNumber: '254734567890',
      propertyName: 'Parklands Plaza',
      unitNumber: 'C302',
    },
    {
      id: '4',
      name: 'Grace Akinyi',
      phoneNumber: '254745678901',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A203',
    },
    {
      id: '5',
      name: 'Peter Mwangi',
      phoneNumber: '254756789012',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B108',
    },
  ];

  const mockTransactions: Transaction[] = [
    {
      id: '1',
      transactionId: 'MPX1737453504229',
      tenantName: 'Alice Muthoni',
      tenantAvatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A102',
      amount: 45000,
      paymentMethod: 'M-Pesa',
      status: 'completed',
      date: '2026-01-20T14:30:00',
      receiptNumber: 'RCP-2026-001',
      description: 'January 2026 Rent',
      vatAmount: 7200,
    },
    {
      id: '2',
      transactionId: 'ATM1737453504230',
      tenantName: 'Robert Kipchoge',
      tenantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B201',
      amount: 38000,
      paymentMethod: 'Airtel Money',
      status: 'completed',
      date: '2026-01-19T10:15:00',
      receiptNumber: 'RCP-2026-002',
      description: 'January 2026 Rent',
      vatAmount: 6080,
    },
    {
      id: '3',
      transactionId: 'MPX1737453504231',
      tenantName: 'Catherine Wangari',
      propertyName: 'Parklands Plaza',
      unitNumber: 'C201',
      amount: 52000,
      paymentMethod: 'M-Pesa',
      status: 'completed',
      date: '2026-01-18T16:45:00',
      receiptNumber: 'RCP-2026-003',
      description: 'January 2026 Rent',
      vatAmount: 8320,
    },
    {
      id: '4',
      transactionId: 'BNK1737453504232',
      tenantName: 'Michael Odhiambo',
      tenantAvatar: 'https://images.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg',
      propertyName: 'Westlands Apartments',
      unitNumber: 'A204',
      amount: 45000,
      paymentMethod: 'Bank Transfer',
      status: 'completed',
      date: '2026-01-17T09:20:00',
      receiptNumber: 'RCP-2026-004',
      description: 'January 2026 Rent',
      vatAmount: 7200,
    },
    {
      id: '5',
      transactionId: 'MPX1737453504233',
      tenantName: 'Elizabeth Nyambura',
      tenantAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      propertyName: 'Kilimani Heights',
      unitNumber: 'B305',
      amount: 38000,
      paymentMethod: 'M-Pesa',
      status: 'pending',
      date: '2026-01-21T11:00:00',
      receiptNumber: 'RCP-2026-005',
      description: 'January 2026 Rent',
      vatAmount: 6080,
    },
  ];

  const handleInitiatePayment = (invoice: Invoice) => {
    const tenant = mockTenants.find((t) => t.name === invoice.tenantName);
    if (tenant) {
      setCurrentPaymentData({
        tenantName: invoice.tenantName,
        amount: invoice.amount,
        phoneNumber: tenant.phoneNumber,
        description: invoice.description,
      });
      setIsMpesaModalOpen(true);
    }
  };

  const handleViewDetails = (invoice: Invoice) => {
    if (!isHydrated) return;
    console.log('View invoice details:', invoice);
  };

  const handleInitiatePaymentFromPanel = (data: PaymentData) => {
    if (!isHydrated) return;
    const tenant = mockTenants.find((t) => t.id === data.tenantId);
    if (tenant) {
      setCurrentPaymentData({
        tenantName: tenant.name,
        amount: data.amount,
        phoneNumber: data.phoneNumber,
        description: data.description,
      });
      setIsMpesaModalOpen(true);
    }
  };

  const handleViewReceipt = (transaction: Transaction) => {
    if (!isHydrated) return;
    console.log('View receipt:', transaction);
  };

  const handleDownloadReceipt = (transaction: Transaction) => {
    if (!isHydrated) return;
    console.log('Download receipt:', transaction);
  };

  const handleProcessBulkPayment = (items: BulkPaymentItem[]) => {
    if (!isHydrated) return;
    console.log('Processing bulk payments:', items);
  };

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-card rounded-lg p-6 shadow-warm-sm border border-border animate-pulse">
              <div className="w-12 h-12 bg-muted rounded-lg mb-4" />
              <div className="h-4 bg-muted rounded w-24 mb-2" />
              <div className="h-6 bg-muted rounded w-32" />
            </div>
          ))}
        </div>
        <div className="bg-card rounded-lg p-6 shadow-warm-sm border border-border animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PaymentSummaryCards summary={mockSummary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PendingInvoicesTable
            invoices={mockInvoices}
            onInitiatePayment={handleInitiatePayment}
            onViewDetails={handleViewDetails}
          />
          <BulkPaymentProcessor onProcessBulkPayment={handleProcessBulkPayment} />
        </div>
        <div className="lg:col-span-1">
          <PaymentInitiationPanel
            tenants={mockTenants}
            onInitiatePayment={handleInitiatePaymentFromPanel}
          />
        </div>
      </div>

      <TransactionHistory
        transactions={mockTransactions}
        onViewReceipt={handleViewReceipt}
        onDownloadReceipt={handleDownloadReceipt}
      />

      <MpesaSTKPushModal
        isOpen={isMpesaModalOpen}
        onClose={() => setIsMpesaModalOpen(false)}
        paymentData={currentPaymentData}
      />
    </div>
  );
}