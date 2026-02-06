import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProperties } from '../data/mockProperties';
import type { Property } from '../types/Property';

export const PropertyDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [property, setProperty] = useState<Property | null>(null);

    useEffect(() => {
        if (id) {
            const foundProperty = mockProperties.find(p => p.id === parseInt(id));
            if (foundProperty) {
                setProperty(foundProperty);
            } else {
                navigate('/');
            }
        }
    }, [id, navigate]);

    if (!property) return null;

    const formatter = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-300">
            <button
                onClick={() => navigate('/')}
                className="mb-6 flex items-center text-gray-600 hover:text-indigo-600 transition-colors font-medium"
            >
                ← Back to listings
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/2 h-96 lg:h-auto relative">
                        <img
                            src={property.image}
                            alt={property.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col">
                        <div className="mb-6">
                            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold uppercase tracking-wide mb-2">
                                For Rent
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h2>
                            <p className="text-gray-500 flex items-center">
                                📍 {property.location}
                            </p>
                        </div>

                        <div className="mb-8 pb-8 border-b border-gray-100">
                            <p className="text-4xl font-bold text-indigo-600">
                                {formatter.format(property.price)}
                                <span className="text-lg font-normal text-gray-500">/yr</span>
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-6 mb-10">
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <span className="block text-2xl mb-2">🛏️</span>
                                <span className="text-gray-600 font-medium">{property.bedrooms} Beds</span>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <span className="block text-2xl mb-2">🚿</span>
                                <span className="text-gray-600 font-medium">{property.bathrooms} Baths</span>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <span className="block text-2xl mb-2">📏</span>
                                <span className="text-gray-600 font-medium">{property.id * 100 + 500} sqft</span>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-4">About this home</h3>
                        <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                            {property.description}
                        </p>

                        <h3 className="text-xl font-bold text-gray-900 mb-4">Amenities</h3>
                        <div className="flex flex-wrap gap-3 mb-10">
                            {property.amenities.map((amenity) => (
                                <span key={amenity} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                                    {amenity}
                                </span>
                            ))}
                        </div>

                        <button className="mt-auto w-full bg-indigo-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 cursor-pointer">
                            Book a Viewing
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
