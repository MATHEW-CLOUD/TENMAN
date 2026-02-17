import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import Breadcrumb from '@/components/common/Breadcrumb';
import PropertyManagementInteractive from './components/PropertyManagementInteractive';

export const metadata: Metadata = {
  title: 'Property Management - TenantMaster',
  description: 'Comprehensive property administration with unit management, document tracking, maintenance oversight, and detailed analytics for property performance monitoring.',
};

export default function PropertyManagementPage() {
  const mockPropertyData = {
    id: 'prop-001',
    name: 'Greenview Apartments',
    address: 'Kilimani Road, Nairobi',
    county: 'Nairobi County',
    gpsCoordinates: {
      lat: -1.2921,
      lng: 36.7856
    },
    images: [
      {
        url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Modern apartment building exterior with glass balconies and landscaped gardens in Nairobi'
      },
      {
        url: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Spacious apartment lobby with marble floors and contemporary furniture'
      },
      {
        url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Rooftop swimming pool area with lounge chairs and city skyline view'
      },
      {
        url: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Modern fitness center with exercise equipment and floor-to-ceiling windows'
      },
      {
        url: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Underground parking garage with numbered spaces and LED lighting'
      }
    ],
    totalUnits: 48,
    occupiedUnits: 42,
    monthlyRevenue: 3840000
  };

  const mockUnitsData = [
    {
      id: 'unit-001',
      unitNumber: 'A101',
      type: '2 Bedroom',
      floorPlan: '85 sqm',
      rent: 65000,
      tenant: 'James Mwangi',
      status: 'occupied' as const,
      leaseExpiry: '15/08/2026'
    },
    {
      id: 'unit-002',
      unitNumber: 'A102',
      type: '3 Bedroom',
      floorPlan: '120 sqm',
      rent: 95000,
      tenant: 'Sarah Wanjiku',
      status: 'occupied' as const,
      leaseExpiry: '22/11/2026'
    },
    {
      id: 'unit-003',
      unitNumber: 'A103',
      type: '1 Bedroom',
      floorPlan: '55 sqm',
      rent: 45000,
      tenant: null,
      status: 'vacant' as const,
      leaseExpiry: null
    },
    {
      id: 'unit-004',
      unitNumber: 'B201',
      type: '2 Bedroom',
      floorPlan: '85 sqm',
      rent: 65000,
      tenant: 'Peter Ochieng',
      status: 'occupied' as const,
      leaseExpiry: '10/05/2026'
    },
    {
      id: 'unit-005',
      unitNumber: 'B202',
      type: '2 Bedroom',
      floorPlan: '85 sqm',
      rent: 65000,
      tenant: null,
      status: 'maintenance' as const,
      leaseExpiry: null
    },
    {
      id: 'unit-006',
      unitNumber: 'B203',
      type: '3 Bedroom',
      floorPlan: '120 sqm',
      rent: 95000,
      tenant: 'Mary Njeri',
      status: 'occupied' as const,
      leaseExpiry: '18/09/2026'
    },
    {
      id: 'unit-007',
      unitNumber: 'C301',
      type: '1 Bedroom',
      floorPlan: '55 sqm',
      rent: 45000,
      tenant: 'David Kamau',
      status: 'occupied' as const,
      leaseExpiry: '05/07/2026'
    },
    {
      id: 'unit-008',
      unitNumber: 'C302',
      type: '2 Bedroom',
      floorPlan: '85 sqm',
      rent: 65000,
      tenant: null,
      status: 'vacant' as const,
      leaseExpiry: null
    }
  ];

  const mockDocumentsData = [
    {
      id: 'doc-001',
      name: 'Fire Safety Certificate 2026.pdf',
      type: 'PDF',
      category: 'fire_safety' as const,
      uploadDate: '05/01/2026',
      expiryDate: '05/01/2027',
      status: 'verified' as const,
      size: '2.4 MB',
      uploadedBy: 'Admin User'
    },
    {
      id: 'doc-002',
      name: 'Business Permit Renewal.pdf',
      type: 'PDF',
      category: 'business_permit' as const,
      uploadDate: '12/12/2025',
      expiryDate: '28/02/2026',
      status: 'pending' as const,
      size: '1.8 MB',
      uploadedBy: 'Property Manager'
    },
    {
      id: 'doc-003',
      name: 'Health Permit Certificate.pdf',
      type: 'PDF',
      category: 'health_permit' as const,
      uploadDate: '20/11/2025',
      expiryDate: '20/11/2026',
      status: 'verified' as const,
      size: '1.2 MB',
      uploadedBy: 'Admin User'
    },
    {
      id: 'doc-004',
      name: 'Property Insurance Policy.pdf',
      type: 'PDF',
      category: 'insurance' as const,
      uploadDate: '01/01/2026',
      expiryDate: '31/12/2026',
      status: 'verified' as const,
      size: '3.5 MB',
      uploadedBy: 'Admin User'
    },
    {
      id: 'doc-005',
      name: 'Master Lease Agreement Template.docx',
      type: 'DOCX',
      category: 'lease' as const,
      uploadDate: '15/10/2025',
      expiryDate: null,
      status: 'verified' as const,
      size: '856 KB',
      uploadedBy: 'Legal Team'
    },
    {
      id: 'doc-006',
      name: 'Building Plans Approved.pdf',
      type: 'PDF',
      category: 'other' as const,
      uploadDate: '08/09/2025',
      expiryDate: null,
      status: 'verified' as const,
      size: '5.2 MB',
      uploadedBy: 'Architect'
    }
  ];

  const mockMaintenanceData = [
    {
      id: 'maint-001',
      title: 'Water Leakage in Bathroom',
      description: 'Persistent water leak from bathroom ceiling causing damage to walls and floor',
      unit: 'A101',
      priority: 'urgent' as const,
      status: 'in_progress' as const,
      assignedTo: 'John Plumber',
      reportedBy: 'James Mwangi',
      reportedDate: '18/01/2026',
      completedDate: null,
      category: 'Plumbing'
    },
    {
      id: 'maint-002',
      title: 'Broken Window Lock',
      description: 'Window lock mechanism broken in master bedroom, security concern',
      unit: 'B201',
      priority: 'high' as const,
      status: 'open' as const,
      assignedTo: null,
      reportedBy: 'Peter Ochieng',
      reportedDate: '20/01/2026',
      completedDate: null,
      category: 'Carpentry'
    },
    {
      id: 'maint-003',
      title: 'Air Conditioning Not Cooling',
      description: 'AC unit running but not producing cold air, possible refrigerant issue',
      unit: 'A102',
      priority: 'medium' as const,
      status: 'open' as const,
      assignedTo: null,
      reportedBy: 'Sarah Wanjiku',
      reportedDate: '19/01/2026',
      completedDate: null,
      category: 'HVAC'
    },
    {
      id: 'maint-004',
      title: 'Elevator Maintenance',
      description: 'Scheduled quarterly maintenance and safety inspection for main elevator',
      unit: 'Common Area',
      priority: 'medium' as const,
      status: 'in_progress' as const,
      assignedTo: 'Elevator Tech Ltd',
      reportedBy: 'Property Manager',
      reportedDate: '15/01/2026',
      completedDate: null,
      category: 'Elevator'
    },
    {
      id: 'maint-005',
      title: 'Kitchen Cabinet Hinge Repair',
      description: 'Cabinet door hinge loose and needs tightening or replacement',
      unit: 'C301',
      priority: 'low' as const,
      status: 'completed' as const,
      assignedTo: 'Mike Carpenter',
      reportedBy: 'David Kamau',
      reportedDate: '10/01/2026',
      completedDate: '17/01/2026',
      category: 'Carpentry'
    },
    {
      id: 'maint-006',
      title: 'Parking Gate Malfunction',
      description: 'Automated parking gate not responding to remote controls',
      unit: 'Common Area',
      priority: 'high' as const,
      status: 'open' as const,
      assignedTo: null,
      reportedBy: 'Security Guard',
      reportedDate: '21/01/2026',
      completedDate: null,
      category: 'Electrical'
    }
  ];

  const mockAnalyticsData = {
    occupancyTrend: [
      { month: 'Aug 2025', occupancy: 82, revenue: 3280000 },
      { month: 'Sep 2025', occupancy: 85, revenue: 3400000 },
      { month: 'Oct 2025', occupancy: 83, revenue: 3320000 },
      { month: 'Nov 2025', occupancy: 87, revenue: 3480000 },
      { month: 'Dec 2025', occupancy: 89, revenue: 3560000 },
      { month: 'Jan 2026', occupancy: 88, revenue: 3520000 }
    ],
    revenueByType: [
      { type: '1 Bedroom', revenue: 540000 },
      { type: '2 Bedroom', revenue: 1950000 },
      { type: '3 Bedroom', revenue: 1350000 }
    ],
    maintenanceCosts: [
      { month: 'Aug 2025', cost: 125000 },
      { month: 'Sep 2025', cost: 98000 },
      { month: 'Oct 2025', cost: 142000 },
      { month: 'Nov 2025', cost: 87000 },
      { month: 'Dec 2025', cost: 156000 },
      { month: 'Jan 2026', cost: 103000 }
    ]
  };

  const mockNotifications = [
    {
      id: 'notif-001',
      title: 'Urgent Maintenance Request',
      message: 'Water leakage reported in Unit A101 requires immediate attention',
      timestamp: '2026-01-21T09:30:00',
      read: false,
      link: '/property-management',
      type: 'maintenance' as const
    },
    {
      id: 'notif-002',
      title: 'Business Permit Expiring Soon',
      message: 'Business permit for Greenview Apartments expires in 38 days',
      timestamp: '2026-01-20T14:15:00',
      read: false,
      link: '/property-management',
      type: 'alert' as const
    }
  ];

  return (
    <>
      <Header notifications={mockNotifications} />
      <main className="min-h-screen bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Breadcrumb />
          </div>
          <PropertyManagementInteractive
            propertyData={mockPropertyData}
            unitsData={mockUnitsData}
            documentsData={mockDocumentsData}
            maintenanceData={mockMaintenanceData}
            analyticsData={mockAnalyticsData}
          />
        </div>
      </main>
    </>
  );
}