import type { Property } from '../types/Property';
import { PropertyCard } from './PropertyCard';

interface PropertyListProps {
    properties: Property[];
    onPropertyClick: (property: Property) => void;
    isLoading?: boolean;
}

export const PropertyList = ({ properties, onPropertyClick, isLoading = false }: PropertyListProps) => {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 h-96 animate-pulse">
                        <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="h-8 bg-gray-200 rounded w-full mt-auto"></div>
                    </div>
                ))}
            </div>
        );
    }

    if (properties.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-medium text-gray-900">No properties found</h3>
                <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
                <PropertyCard
                    key={property.id}
                    property={property}
                    onClick={onPropertyClick}
                />
            ))}
        </div>
    );
};
