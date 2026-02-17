'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Document {
  id: string;
  name: string;
  type: string;
  category: 'fire_safety' | 'business_permit' | 'health_permit' | 'lease' | 'insurance' | 'other';
  uploadDate: string;
  expiryDate: string | null;
  status: 'verified' | 'pending' | 'expired' | 'rejected';
  size: string;
  uploadedBy: string;
}

interface DocumentsTabProps {
  documents: Document[];
}

export default function DocumentsTab({ documents }: DocumentsTabProps) {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = filterCategory === 'all' || doc.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;
    return matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'expired':
        return 'bg-error/10 text-error';
      case 'rejected':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fire_safety':
        return 'FireIcon';
      case 'business_permit':
        return 'BuildingOfficeIcon';
      case 'health_permit':
        return 'ShieldCheckIcon';
      case 'lease':
        return 'DocumentTextIcon';
      case 'insurance':
        return 'ShieldExclamationIcon';
      default:
        return 'DocumentIcon';
    }
  };

  const getCategoryLabel = (category: string) => {
    return category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Categories</option>
            <option value="fire_safety">Fire Safety</option>
            <option value="business_permit">Business Permit</option>
            <option value="health_permit">Health Permit</option>
            <option value="lease">Lease Documents</option>
            <option value="insurance">Insurance</option>
            <option value="other">Other</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Status</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="expired">Expired</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-smooth flex items-center gap-2 shadow-warm-sm w-full sm:w-auto justify-center">
          <Icon name="ArrowUpTrayIcon" size={18} />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Compliance Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg shadow-warm-sm p-4 border-l-4 border-success">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="FireIcon" size={24} className="text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Fire Safety</p>
              <p className="font-semibold text-success">Valid</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4 border-l-4 border-warning">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="BuildingOfficeIcon" size={24} className="text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Business Permit</p>
              <p className="font-semibold text-warning">Expiring Soon</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4 border-l-4 border-success">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="ShieldCheckIcon" size={24} className="text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Health Permit</p>
              <p className="font-semibold text-success">Valid</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4 border-l-4 border-success">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="ShieldExclamationIcon" size={24} className="text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground caption">Insurance</p>
              <p className="font-semibold text-success">Valid</p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div className="bg-card rounded-lg shadow-warm-md overflow-hidden">
        <div className="divide-y divide-border">
          {filteredDocuments.map((doc) => (
            <div key={doc.id} className="p-4 hover:bg-muted/50 transition-smooth">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={getCategoryIcon(doc.category) as any} size={24} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{doc.name}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground caption">{getCategoryLabel(doc.category)}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground caption">{doc.size}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground caption">Uploaded {doc.uploadDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium caption ${getStatusColor(doc.status)}`}>
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </span>
                  {doc.expiryDate && (
                    <div className="hidden sm:block text-sm text-muted-foreground caption">
                      Expires: {doc.expiryDate}
                    </div>
                  )}
                  <div className="flex gap-1">
                    <button className="p-2 hover:bg-muted rounded transition-smooth" aria-label="Download document">
                      <Icon name="ArrowDownTrayIcon" size={18} className="text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded transition-smooth" aria-label="View document">
                      <Icon name="EyeIcon" size={18} className="text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded transition-smooth" aria-label="Delete document">
                      <Icon name="TrashIcon" size={18} className="text-error" />
                    </button>
                  </div>
                </div>
              </div>
              {doc.expiryDate && (
                <div className="sm:hidden mt-2 text-sm text-muted-foreground caption">
                  Expires: {doc.expiryDate}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {filteredDocuments.length === 0 && (
        <div className="bg-card rounded-lg shadow-warm-md p-12 text-center">
          <Icon name="DocumentIcon" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No documents found matching your criteria</p>
        </div>
      )}
    </div>
  );
}