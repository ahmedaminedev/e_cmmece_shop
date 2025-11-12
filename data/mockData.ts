
import { Product, Order, FeaturedProduct, LastOrder } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Dragon Touch Max10 Tablet',
    category: 'Android 500X',
    price: 129.99,
    originalPrice: 140.00,
    rating: 4,
    reviewCount: 1,
    stock: 11,
    imageUrl: 'https://picsum.photos/seed/tablet/400/400',
    discount: 10,
  },
  {
    id: 2,
    name: 'Apple Watch Series 3GPS-42mm',
    category: 'Sport Band',
    price: 249.00,
    originalPrice: 280.00,
    rating: 5,
    reviewCount: 1,
    stock: 21,
    imageUrl: 'https://picsum.photos/seed/watch/400/400',
    discount: 10,
  },
  {
    id: 3,
    name: 'AirPods Max',
    category: 'Audio',
    price: 579.00,
    rating: 5,
    reviewCount: 120,
    stock: 50,
    imageUrl: 'https://i.imgur.com/jE9jW25.png',
  },
  {
    id: 4,
    name: 'Samsung s24 ultra',
    category: 'Phone & Accessories',
    price: 1299.00,
    rating: 5,
    reviewCount: 89,
    stock: 30,
    imageUrl: 'https://i.imgur.com/Abz2t6p.png',
  },
  {
    id: 5,
    name: 'I Phone 15 Pro Max',
    category: 'Phone & Accessories',
    price: 1199.00,
    originalPrice: 1399.00,
    rating: 5,
    reviewCount: 210,
    stock: 45,
    imageUrl: 'https://i.imgur.com/39a62M8.png',
    discount: 7
  },
  {
    id: 6,
    name: 'Carole Sofa',
    description: 'Colton Velvet',
    category: 'Furniture',
    price: 278.87,
    rating: 4,
    reviewCount: 45,
    stock: 15,
    imageUrl: 'https://i.imgur.com/tL4am2s.png',
  },
  {
    id: 7,
    name: 'Ceramic Vase',
    category: 'Home Decor',
    price: 86.00,
    rating: 5,
    reviewCount: 150,
    stock: 60,
    imageUrl: 'https://i.imgur.com/zSHy64C.png',
  },
  {
    id: 8,
    name: 'Angel Bar Stool',
    category: 'Furniture',
    price: 230.00,
    rating: 5,
    reviewCount: 33,
    stock: 12,
    imageUrl: 'https://i.imgur.com/JIXaD0V.png',
  },
  {
    id: 9,
    name: 'Modern Bookshelf',
    category: 'Furniture',
    price: 180.50,
    rating: 4,
    reviewCount: 22,
    stock: 25,
    imageUrl: 'https://picsum.photos/seed/bookshelf/400/400',
  },
  {
    id: 10,
    name: 'Bluetooth Speaker',
    category: 'Audio',
    price: 75.00,
    originalPrice: 90.00,
    rating: 5,
    reviewCount: 180,
    stock: 70,
    imageUrl: 'https://picsum.photos/seed/btspeaker/400/400',
    discount: 17,
  },
  {
    id: 11,
    name: 'Ergonomic Office Chair',
    category: 'Furniture',
    price: 350.00,
    rating: 5,
    reviewCount: 95,
    stock: 18,
    imageUrl: 'https://picsum.photos/seed/officechair/400/400',
  },
  {
    id: 12,
    name: 'Smart Coffee Maker',
    category: 'Home Appliances',
    price: 129.00,
    rating: 4,
    reviewCount: 65,
    stock: 35,
    imageUrl: 'https://picsum.photos/seed/coffeemaker/400/400',
  },
  {
    id: 13,
    name: 'Velvet Dreams Sofa',
    category: 'Furniture',
    price: 499.99,
    rating: 5,
    reviewCount: 18,
    stock: 8,
    imageUrl: 'https://i.imgur.com/5i0kGzL.png',
  },
  {
    id: 14,
    name: 'Sunset Lounge Sofa',
    category: 'Furniture',
    price: 549.99,
    rating: 5,
    reviewCount: 25,
    stock: 10,
    imageUrl: 'https://i.imgur.com/Y314YxS.png',
  }
];

export const lastOrders: LastOrder[] = [
  { id: '1', productName: 'Chair Red', imageUrl: 'https://picsum.photos/seed/chair/100/100' },
  { id: '2', productName: 'Armchair', imageUrl: 'https://picsum.photos/seed/armchair/100/100' },
];

export const orders: Order[] = [
    {
        id: 'ORD-2024-001',
        customerName: 'John Doe',
        date: '2024-07-28',
        total: 708.99,
        status: 'Delivered',
        items: [
            { product: products[2], quantity: 1 },
            { product: products[0], quantity: 1 },
        ]
    },
    {
        id: 'ORD-2024-002',
        customerName: 'Jane Smith',
        date: '2024-07-27',
        total: 1120.00,
        status: 'Shipped',
        items: [{ product: products[3], quantity: 1 }]
    },
    {
        id: 'ORD-2024-003',
        customerName: 'Mike Johnson',
        date: '2024-07-27',
        total: 558.94,
        status: 'Pending',
        items: [
            { product: products[5], quantity: 2 }
        ]
    },
     {
        id: 'ORD-2024-004',
        customerName: 'Emily Davis',
        date: '2024-07-26',
        total: 129.00,
        status: 'Delivered',
        items: [{ product: products[11], quantity: 1 }]
    },
    {
        id: 'ORD-2024-005',
        customerName: 'Robert Brown',
        date: '2024-07-25',
        total: 150.00,
        status: 'Cancelled',
        items: [{ product: products[9], quantity: 2 }]
    }
];

export const featuredProducts: FeaturedProduct[] = [
  {
    id: 1,
    title: 'Home Speaker',
    subtitle: 'WEEKEND DISCOUNT',
    description: "Don't miss the last opportunity.",
    imageUrl: 'https://picsum.photos/seed/speaker/400/300',
    bgColor: 'bg-gray-100'
  },
  {
    id: 2,
    title: 'New Smartphones',
    subtitle: 'WEEKEND DISCOUNT',
    description: "Don't miss the last opportunity.",
    imageUrl: 'https://picsum.photos/seed/smartphones/400/300',
    bgColor: 'bg-gray-100'
  },
  {
    id: 3,
    title: '3 Headphones',
    subtitle: 'WEEKEND DISCOUNT',
    description: "Don't miss the last opportunity.",
    imageUrl: 'https://picsum.photos/seed/headphones/800/400',
    bgColor: 'bg-gray-100'
  }
];
