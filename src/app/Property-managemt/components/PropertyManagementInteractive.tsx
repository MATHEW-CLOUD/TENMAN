'use client';

import { useState, useEffect } from 'react';
import PropertyHeader from './PropertyHeader';
import UnitsTab from './UnitsTab';
import DocumentsTab from './DocumentsTab';
import MaintenanceTab from './MaintenanceTab';
import AnalyticsTab from './AnalyticsTab';
import Icon from '@/components/ui/AppIcon';

interface PropertyManagementInteractiveProps {
  propertyData: any;
  unitsData: any[];
  documentsData: any[];
  maintenanceData: any[];
  analyticsData: any;
}

export default function PropertyManagementInteractive({
  propertyData,
  unitsData,
  documentsData,
  maintenanceData,
  analyticsData
}: PropertyManagementInteractiveProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('units');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="bg-card rounded-lg shadow-warm-md h-96 animate-pulse" />
        <div className="bg-card rounded-lg shadow-warm-md h-64 animate-pulse" />
      </div>
    );
  }

  const tabs = [
    { id: 'units', label: 'Units', icon: 'BuildingOfficeIcon', count: unitsData.length },
    { id: 'documents', label: 'Documents', icon: 'DocumentTextIcon', count: documentsData.length },
    { id: 'maintenance', label: 'Maintenance', icon: 'WrenchScrewdriverIcon', count: maintenanceData.filter(r => r.status !== 'completed').length },
    { id: 'analytics', label: 'Analytics', icon: 'ChartBarIcon', count: null },
  ];

  return (
    <div className="space-y-6">
      <PropertyHeader property={propertyData} />

      {/* Tabs Navigation */}
      <div className="bg-card rounded-lg shadow-warm-md overflow-hidden">
        <div className="border-b border-border overflow-x-auto">
          <div className="flex min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-4 font-medium transition-smooth relative
                  ${activeTab === tab.id
                    ? 'text-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }
                `}
              >
                <Icon name={tab.icon as any} size={20} />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span className={`
                    px-2 py-0.5 rounded-full text-xs font-semibold caption
                    ${activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                    }
                  `}>
                    {tab.count}
                  </span>
                )}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'units' && <UnitsTab units={unitsData} />}
          {activeTab === 'documents' && <DocumentsTab documents={documentsData} />}
          {activeTab === 'maintenance' && <MaintenanceTab requests={maintenanceData} />}
          {activeTab === 'analytics' && <AnalyticsTab data={analyticsData} />}
        </div>
      </div>
    </div>
  );
}