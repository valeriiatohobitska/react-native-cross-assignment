export type Category = {
  id: string;
  title: string;
};

export type Product = {
  id: string;
  title: string;
  price: string;
  rating: number;
  imageUrl: string;
  category: string;
};

export const categories: Category[] = [
  { id: 'all', title: 'All' },
  { id: 'chairs', title: 'Chairs' },
  { id: 'tables', title: 'Tables' },
  { id: 'lighting', title: 'Lighting' },
  { id: 'decor', title: 'Decor' },
];

export const products: Product[] = [
  {
    id: '1',
    title: 'Nordic Lounge Chair',
    price: '$129',
    rating: 4.8,
    category: 'Chairs',
    imageUrl:
      'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    title: 'Walnut Coffee Table',
    price: '$89',
    rating: 4.6,
    category: 'Tables',
    imageUrl:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    title: 'Soft Floor Lamp',
    price: '$64',
    rating: 4.7,
    category: 'Lighting',
    imageUrl:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4',
    title: 'Ceramic Plant Pot',
    price: '$32',
    rating: 4.9,
    category: 'Decor',
    imageUrl:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
  },
];
