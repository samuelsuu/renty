
interface Property {
    id: number;
    title: string;
    location: string;
    price: number;
    image: string;
    bedrooms: number;
    bathrooms: number;
    amenities: string[];
    description: string;
    type?: string;
}

export type { Property };
