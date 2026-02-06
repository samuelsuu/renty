import { useState, useMemo } from 'react';
import { FilterBar } from './FilterBar';
import { PropertyList } from './PropertyList';
import { mockProperties } from '../data/mockProperties';
import type { Property } from '../types/Property';
import { useNavigate } from 'react-router-dom';

export const HomePage = () => {
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const navigate = useNavigate();

    // Derive unique locations
    const locations = useMemo(() => {
        return Array.from(new Set(mockProperties.map(p => p.location))).sort();
    }, []);

    // Filter and sort properties
    const filteredAndSortedProperties = useMemo(() => {
        let result = [...mockProperties];

        if (selectedLocation) {
            result = result.filter(p => p.location === selectedLocation);
        }

        result.sort((a, b) => {
            if (sortOrder === 'asc') {
                return a.price - b.price;
            } else {
                return b.price - a.price;
            }
        });

        return result;
    }, [selectedLocation, sortOrder]);

    const handlePropertyClick = (property: Property) => {
        navigate(`/property/${property.id}`);
    };

    return (
        <>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Find your dream home</h2>
                <p className="mt-2 text-gray-600">Search properties for rent in your favorite location.</p>
            </div>

            <FilterBar
                locations={locations}
                selectedLocation={selectedLocation}
                onLocationChange={setSelectedLocation}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
            />

            <PropertyList
                properties={filteredAndSortedProperties}
                onPropertyClick={handlePropertyClick}
            />
        </>
    );
};
