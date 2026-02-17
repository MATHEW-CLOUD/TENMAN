import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import Breadcrumb from '@/components/common/Breadcrumb';
import PaymentProcessingInteractive from './components/PaymentProcessingInteractive';

export const metadata: Metadata = {
  title: 'Payment Processing - TenantMaster',
  description: 'Manage multi-channel payment collection with real-time M-Pesa integration, comprehensive transaction tracking, and automated invoice generation for efficient rent collection.',
};

export default function PaymentProcessingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Breadcrumb />
            <div className="mt-4">
              <h1 className="text-3xl font-semibold text-foreground mb-2">
                Payment Processing
              </h1>
              <p className="text-muted-foreground">
                Manage rent collection, process payments, and track transactions across all properties
              </p>
            </div>
          </div>

          <PaymentProcessingInteractive />
        </div>
      </main>
    </div>
  );
}