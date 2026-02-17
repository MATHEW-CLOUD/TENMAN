'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Unit {
  id: string;
  unitNumber: string;
  type: string;
  floorPlan: string;
  rent: number;
  tenant: string | null;
  status: 'occupied' | 'vacant' | 'maintenance';
  leaseExpiry: string | null;
}

interface UnitsTabProps {
  units: Unit[];
}

export default function UnitsTab({ units }: UnitsTabProps) {
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredUnits = units.filter(unit => {
    const matchesSearch = unit.unitNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         unit.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (unit.tenant && unit.tenant.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterStatus === 'all' || unit.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleSelectAll = () => {
    if (selectedUnits.length === filteredUnits.length) {
      setSelectedUnits([]);
    } else {
      setSelectedUnits(filteredUnits.map(u => u.id));
    }
  };

  const handleSelectUnit = (unitId: string) => {
    setSelectedUnits(prev =>
      prev.includes(unitId)
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'occupied':
        return 'bg-success/10 text-success';
      case 'vacant':
        return 'bg-warning/10 text-warning';
      case 'maintenance':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial sm:w-64">
            <Icon name="MagnifyingGlassIcon" size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search units..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Status</option>
            <option value="occupied">Occupied</option>
            <option value="vacant">Vacant</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {selectedUnits.length > 0 && (
            <button className="px-4 py-2 bg-muted text-foreground rounded-md font-medium hover:bg-muted/80 transition-smooth flex items-center gap-2">
              <Icon name="PencilIcon" size={18} />
              <span className="hidden sm:inline">Bulk Edit ({selectedUnits.length})</span>
              <span className="sm:hidden">Edit ({selectedUnits.length})</span>
            </button>
          )}
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-smooth flex items-center gap-2 shadow-warm-sm">
            <Icon name="PlusIcon" size={18} />
            <span>Add Unit</span>
          </button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-card rounded-lg shadow-warm-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUnits.length === filteredUnits.length && filteredUnits.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-input"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Unit Number</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Floor Plan</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Rent (KES)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Tenant</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Lease Expiry</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUnits.map((unit) => (
                <tr key={unit.id} className="hover:bg-muted/50 transition-smooth">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedUnits.includes(unit.id)}
                      onChange={() => handleSelectUnit(unit.id)}
                      className="w-4 h-4 rounded border-input"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium data-text">{unit.unitNumber}</td>
                  <td className="px-4 py-3 text-sm">{unit.type}</td>
                  <td className="px-4 py-3 text-sm caption">{unit.floorPlan}</td>
                  <td className="px-4 py-3 font-medium data-text">{unit.rent.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">{unit.tenant || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium caption ${getStatusColor(unit.status)}`}>
                      {unit.status.charAt(0).toUpperCase() + unit.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm caption">{unit.leaseExpiry || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-1 hover:bg-muted rounded transition-smooth" aria-label="Edit unit">
                        <Icon name="PencilIcon" size={18} className="text-muted-foreground" />
                      </button>
                      <button className="p-1 hover:bg-muted rounded transition-smooth" aria-label="View details">
                        <Icon name="EyeIcon" size={18} className="text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3">
        {filteredUnits.map((unit) => (
          <div key={unit.id} className="bg-card rounded-lg shadow-warm-md p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedUnits.includes(unit.id)}
                  onChange={() => handleSelectUnit(unit.id)}
                  className="w-4 h-4 rounded border-input"
                />
                <div>
                  <p className="font-semibold data-text">{unit.unitNumber}</p>
                  <p className="text-sm text-muted-foreground">{unit.type}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium caption ${getStatusColor(unit.status)}`}>
                {unit.status.charAt(0).toUpperCase() + unit.status.slice(1)}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Floor Plan:</span>
                <span className="font-medium caption">{unit.floorPlan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rent:</span>
                <span className="font-medium data-text">KES {unit.rent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tenant:</span>
                <span className="font-medium">{unit.tenant || '-'}</span>
              </div>
              {unit.leaseExpiry && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lease Expiry:</span>
                  <span className="font-medium caption">{unit.leaseExpiry}</span>
                </div>
              )}
            </div>
            <div className="flex gap-2 mt-3 pt-3 border-t border-border">
              <button className="flex-1 px-3 py-2 bg-muted text-foreground rounded-md text-sm font-medium hover:bg-muted/80 transition-smooth flex items-center justify-center gap-2">
                <Icon name="PencilIcon" size={16} />
                <span>Edit</span>
              </button>
              <button className="flex-1 px-3 py-2 bg-muted text-foreground rounded-md text-sm font-medium hover:bg-muted/80 transition-smooth flex items-center justify-center gap-2">
                <Icon name="EyeIcon" size={16} />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredUnits.length === 0 && (
        <div className="bg-card rounded-lg shadow-warm-md p-12 text-center">
          <Icon name="BuildingOfficeIcon" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No units found matching your criteria</p>
        </div>
      )}
    </div>
  );
}