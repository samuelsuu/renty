
interface FilterBarProps {
    locations: string[];
    selectedLocation: string;
    onLocationChange: (location: string) => void;
    sortOrder: 'asc' | 'desc';
    onSortChange: (order: 'asc' | 'desc') => void;
}

export const FilterBar = ({
    locations,
    selectedLocation,
    onLocationChange,
    sortOrder,
    onSortChange
}: FilterBarProps) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="w-full md:w-auto flex flex-col md:flex-row gap-4 items-center">
                <label className="text-sm font-medium text-gray-700 min-w-fit">Filter by:</label>
                <select
                    value={selectedLocation}
                    onChange={(e) => onLocationChange(e.target.value)}
                    className="w-full md:w-64 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
                >
                    <option value="">All Locations</option>
                    {locations.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                    ))}
                </select>
            </div>

            <div className="w-full md:w-auto flex flex-col md:flex-row gap-4 items-center">
                <label className="text-sm font-medium text-gray-700 min-w-fit">Sort by Price:</label>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => onSortChange('asc')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${sortOrder === 'asc'
                                ? 'bg-white text-indigo-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Low to High
                    </button>
                    <button
                        onClick={() => onSortChange('desc')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${sortOrder === 'desc'
                                ? 'bg-white text-indigo-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        High to Low
                    </button>
                </div>
            </div>
        </div>
    );
};
