import type { Property } from '../types/Property';

export const mockProperties: Property[] = [
    {
        id: 1,
        title: "Modern Apartment in Victoria Island",
        location: "Victoria Island, Lagos",
        price: 3500000,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 2,
        bathrooms: 2,
        amenities: ["Gym", "Pool", "24/7 Power"],
        description: "Experience luxury living in the heart of VI. This modern apartment features floor-to-ceiling windows, high-end appliances, and access to exclusive building amenities including 24/7 electricity."
    },
    {
        id: 2,
        title: "Cozy Bungalow in Maitama",
        location: "Maitama, Abuja",
        price: 5000000,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 3,
        bathrooms: 3,
        amenities: ["Generator", "BQ", "Garden"],
        description: "A charming house perfect for families. Located in the serene Maitama district, this home offers a spacious compound and a boys' quarters."
    },
    {
        id: 3,
        title: "Luxury Beachfront Villa",
        location: "Lekki Phase 1, Lagos",
        price: 8500000,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 4,
        bathrooms: 4,
        amenities: ["Ocean View", "Private Pool", "Security"],
        description: "Wake up to the ocean breeze in this stunning Lekki villa. Featuring direct beach access, a private swimming pool, and top-notch security."
    },
    {
        id: 4,
        title: "Serviced Flat in Ikeja GRA",
        location: "Ikeja, Lagos",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 2,
        bathrooms: 2,
        amenities: ["Proximity to Airport", "Smart Home", "Rooftop Lounge"],
        description: "A stylish flat in the quiet Ikeja GRA. This unique space combines comfort with convenience, located just minutes from the international airport."
    },
    {
        id: 5,
        title: "Spacious Duplex",
        location: "Port Harcourt, Rivers",
        price: 3000000,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 5,
        bathrooms: 4,
        amenities: ["Gated Community", "Water Treatment", "Large Parking"],
        description: "Enjoy ample space in this family-friendly duplex in a secure estate. Features a dedicated water treatment plant and parking for multiple cars."
    },
    {
        id: 6,
        title: "Studio Apartment",
        location: "Yaba, Lagos",
        price: 1200000,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000",
        bedrooms: 1,
        bathrooms: 1,
        amenities: ["Proximity to Unilag", "Fibre Internet", "Security"],
        description: "Efficient and affordable, this studio is perfect for students or young professionals. Located in the tech hub of Yaba."
    }
];
