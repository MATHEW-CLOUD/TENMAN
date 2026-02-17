'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  unit: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  assignedTo: string | null;
  reportedBy: string;
  reportedDate: string;
  completedDate: string | null;
  category: string;
}

interface MaintenanceTabProps {
  requests: MaintenanceRequest[];
}

export default function MaintenanceTab({ requests }: MaintenanceTabProps) {
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredRequests = requests.filter(req => {
    const matchesPriority = filterPriority === 'all' || req.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || req.status === filterStatus;
    return matchesPriority && matchesStatus;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-error text-error-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'medium':
        return 'bg-primary/80 text-primary-foreground';
      case 'low':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success';
      case 'in_progress':
        return 'bg-primary/10 text-primary';
      case 'open':
        return 'bg-warning/10 text-warning';
      case 'cancelled':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const stats = {
    open: requests.filter(r => r.status === 'open').length,
    inProgress: requests.filter(r => r.status === 'in_progress').length,
    completed: requests.filter(r => r.status === 'completed').length,
    urgent: requests.filter(r => r.priority === 'urgent').length,
  };

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="ExclamationCircleIcon" size={24} className="text-warning" />
            </div>
            <div>
              <p className="text-2xl font-semibold data-text">{stats.open}</p>
              <p className="text-sm text-muted-foreground caption">Open</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="WrenchScrewdriverIcon" size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold data-text">{stats.inProgress}</p>
              <p className="text-sm text-muted-foreground caption">In Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircleIcon" size={24} className="text-success" />
            </div>
            <div>
              <p className="text-2xl font-semibold data-text">{stats.completed}</p>
              <p className="text-sm text-muted-foreground caption">Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-lg shadow-warm-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
              <Icon name="BellAlertIcon" size={24} className="text-error" />
            </div>
            <div>
              <p className="text-2xl font-semibold data-text">{stats.urgent}</p>
              <p className="text-sm text-muted-foreground caption">Urgent</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-smooth flex items-center gap-2 shadow-warm-sm w-full sm:w-auto justify-center">
          <Icon name="PlusIcon" size={18} />
          <span>Schedule Maintenance</span>
        </button>
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-card rounded-lg shadow-warm-md p-4 hover:shadow-warm-lg transition-smooth">
            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">{request.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold caption ${getPriorityColor(request.priority)}`}>
                        {request.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{request.description}</p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Icon name="HomeIcon" size={16} />
                        <span className="caption">Unit {request.unit}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Icon name="TagIcon" size={16} />
                        <span className="caption">{request.category}</span>
                      </div>
                      <span>•</span>
                      <span className="caption">Reported {request.reportedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <div className="flex items-center gap-2">
                    <Icon name="UserIcon" size={16} className="text-muted-foreground" />
                    <span className="text-sm">
                      <span className="text-muted-foreground caption">Reported by:</span>{' '}
                      <span className="font-medium">{request.reportedBy}</span>
                    </span>
                  </div>
                  {request.assignedTo && (
                    <>
                      <span className="text-muted-foreground">•</span>
                      <div className="flex items-center gap-2">
                        <Icon name="WrenchScrewdriverIcon" size={16} className="text-muted-foreground" />
                        <span className="text-sm">
                          <span className="text-muted-foreground caption">Assigned to:</span>{' '}
                          <span className="font-medium">{request.assignedTo}</span>
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="flex lg:flex-col items-center lg:items-end gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium caption whitespace-nowrap ${getStatusColor(request.status)}`}>
                  {getStatusLabel(request.status)}
                </span>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded transition-smooth" aria-label="Edit request">
                    <Icon name="PencilIcon" size={18} className="text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded transition-smooth" aria-label="View details">
                    <Icon name="EyeIcon" size={18} className="text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="bg-card rounded-lg shadow-warm-md p-12 text-center">
          <Icon name="WrenchScrewdriverIcon" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No maintenance requests found matching your criteria</p>
        </div>
      )}
    </div>
  );
}