import { http } from "../../lib/http";
import type { Product } from "./types";

// export const getProducts = async () => {
//   const { data } = await http.get('/products');
//   return data;
// };

const mockProducts: Product[] = [
  { id: 1, name: "Oreo Cream Dream", price: 80, inStock: true, description: "Helado cremoso con trozos de galleta Oreo.", code: "ICEPOST001", category: "Postres", imageURL: "https://i.ibb.co/BK2BZ9MS/ICEPOST001.jpg" },
  { id: 2, name: "Vanilla Sweet Wave", price: 80, inStock: true, description: "Clásico helado de vainilla con textura suave y sabor dulce.", code: "ICEPOST002", category: "Postres", imageURL: "https://i.ibb.co/hJVVMKqp/ICEPOST002.jpg" },
  { id: 3, name: "Coffee Island Rush", price: 80, inStock: true, description: "El impulso perfecto: café intenso con crema suave para los que aman el sabor y la energía.", code: "ICEPOST003", category: "Postres", imageURL: "https://i.ibb.co/1tcrTF9X/ICEPOST003.jpg" },
  { id: 4, name: "Caramelo Beach Flow", price: 80, inStock: true, description: "Caramelo suave con notas saladas y cremosas, como una tarde relajada frente al mar.", code: "ICEPOST004", category: "Postres", imageURL: "" },
  { id: 5, name: "Choco Lava Mood", price: 80, inStock: true, description: "Pura indulgencia: chocolate cremoso con notas profundas y textura fundente que derrite la rutina.", code: "ICEPOST005", category: "Postres", imageURL: "" },
  { id: 6, name: "Chinola Fresh Creamy", price: 80, inStock: true, description: "Helado artesanal de chinola con un toque cremoso y refrescante", code: "ICEFRUT001", category: "Frutales", imageURL: "https://i.ibb.co/k6G7z6LQ/ICEFRUT001.jpg" },
  { id: 7, name: "Fresa Wave Kiss", price: 80, inStock: true, description: "Suave, romántico y refrescante, fresas naturales mezcladas con crema en la ola perfecta.", code: "ICEFRUT002", category: "Frutales", imageURL: "https://i.ibb.co/27gTVqj9/ICEFRUT002.jpg" },
  { id: 8, name: "Coco Chill Vibes", price: 80, inStock: true, description: "Suave, cremoso y lleno de coco natural. Una ola de frescura tropical en cada bocado.", code: "ICEFRUT003", category: "Frutales", imageURL: "https://i.ibb.co/C5HzBZYQ/ICEFRUT003.jpg" },
  { id: 9, name: "Mango Sunset Dream", price: 80, inStock: true, description: "El sabor del atardecer caribeño hecho helado: mango maduro, dulce y jugoso con un toque cremoso.", code: "ICEFRUT004", category: "Frutales", imageURL: "" },
  { id: 10, name: "Naranja Melted Dream", price: 80, inStock: true, description: "Helado cremoso de naranja inspirado en el clásico dominicano morir soñando: refrescante, suave y perfectamente balanceado.", code: "ICEFRUT005", category: "Frutales", imageURL: "" },
  { id: 11, name: "Mojito", price: 80, inStock: true, description: "Helado refrescante con limón y hierbabuena, ligero y vibrante, ideal para combatir el calor con un toque adulto.", code: "ICEALCO001", category: "Alcohol", imageURL: "" },
  { id: 12, name: "Piña Colada", price: 80, inStock: true, description: "Helado cremoso de piña y coco con un suave toque de ron, tropical y perfecto para sentirse en la playa.", code: "ICEALCO002", category: "Alcohol", imageURL: "" },
  { id: 13, name: "Mama Juana", price: 80, inStock: true, description: "Helado cremoso inspirado en la mamajuana dominicana, con notas especiadas y dulces, pensado para disfrutarse con moderación.", code: "ICEALCO003", category: "Alcohol", imageURL: "" }
];

export const getProducts = async (pageSize: number, searchTerm?: string): Promise<{ pagination: { total: number }, products: Product[] }> => {
  console.log("Fetching products with page size:", pageSize);

  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          pagination: { total: mockProducts.length },
          products: mockProducts
            .filter((p) => searchTerm ?
              p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              p.code.toLowerCase().includes(searchTerm.toLowerCase())
            : true)
            .slice(0, pageSize)
        }),
      1000
    )
  );
}