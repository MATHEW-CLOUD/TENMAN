import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface PropertyHeaderProps {
  property: {
    id: string;
    name: string;
    address: string;
    county: string;
    gpsCoordinates: {
      lat: number;
      lng: number;
    };
    images: Array<{
      url: string;
      alt: string;
    }>;
    totalUnits: number;
    occupiedUnits: number;
    monthlyRevenue: number;
  };
}

export default function PropertyHeader({ property }: PropertyHeaderProps) {
  const occupancyRate = ((property.occupiedUnits / property.totalUnits) * 100).toFixed(1);

  return (
    <div className="bg-card rounded-lg shadow-warm-md overflow-hidden">
      {/* Image Gallery */}
      <div className="relative h-64 md:h-80 bg-muted overflow-hidden">
        <AppImage
          src={property.images[0]?.url || '/assets/images/no_image.png'}
          alt={property.images[0]?.alt || 'Property exterior view'}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-4 right-4 flex gap-2">
          {property.images.slice(1, 4).map((image, index) => (
            <div key={index} className="w-16 h-16 rounded-md overflow-hidden border-2 border-white shadow-warm-md">
              <AppImage
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {property.images.length > 4 && (
            <div className="w-16 h-16 rounded-md bg-black/60 flex items-center justify-center text-white text-sm font-semibold border-2 border-white shadow-warm-md">
              +{property.images.length - 4}
            </div>
          )}
        </div>
      </div>

      {/* Property Information */}
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-semibold mb-2">{property.name}</h1>
            <div className="flex items-start gap-2 text-muted-foreground mb-2">
              <Icon name="MapPinIcon" size={20} className="flex-shrink-0 mt-0.5" />
              <span className="text-base">{property.address}, {property.county}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Icon name="GlobeAltIcon" size={20} className="flex-shrink-0" />
              <span className="text-sm caption">
                GPS: {property.gpsCoordinates.lat.toFixed(6)}, {property.gpsCoordinates.lng.toFixed(6)}
              </span>
            </div>
          </div>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-smooth flex items-center gap-2 shadow-warm-sm">
            <Icon name="PencilIcon" size={20} />
            <span>Edit Property</span>
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="BuildingOfficeIcon" size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold data-text">{property.totalUnits}</p>
                <p className="text-sm text-muted-foreground caption">Total Units</p>
              </div>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="UserGroupIcon" size={24} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold data-text">{property.occupiedUnits}</p>
                <p className="text-sm text-muted-foreground caption">
                  Occupied ({occupancyRate}%)
                </p>
              </div>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="CurrencyDollarIcon" size={24} className="text-accent" />
              </div>
              <div>
                <p className="text-2xl font-semibold data-text">
                  KES {property.monthlyRevenue.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground caption">Monthly Revenue</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}