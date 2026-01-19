export type Product = {
    code: string;
    id: number;
    name: string;
    price: number;
    inStock: boolean;
    description?: string;
    category: string;
    imageURL?: string;
};