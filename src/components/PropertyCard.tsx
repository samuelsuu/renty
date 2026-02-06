import type { Property } from '../types/Property';

interface PropertyCardProps {
    property: Property;
    onClick: (property: Property) => void;
}

export const PropertyCard = ({ property, onClick }: PropertyCardProps) => {
    const formatter = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
    });

    return (
        <div
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden cursor-pointer border border-gray-100 group"
            onClick={() => onClick(property)}
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-indigo-600">
                    {property.type || "FOR RENT"}
                </div>
            </div>
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 truncate">{property.title}</h2>
                        <p className="text-gray-500 text-sm flex items-center mt-1">
                            📍 {property.location}
                        </p>
                    </div>
                    <p className="text-xl font-bold text-indigo-600">
                        {formatter.format(property.price)}<span className="text-sm font-normal text-gray-500">/yr</span>
                    </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-gray-500 text-sm border-t border-gray-100 pt-4">
                    <span className="flex items-center gap-1">🛏️ {property.bedrooms} Beds</span>
                    <span className="flex items-center gap-1">🚿 {property.bathrooms} Baths</span>
                    <span className="flex items-center gap-1">✨ {property.amenities.length} Amenities</span>
                </div>
            </div>
        </div>
    );
};
