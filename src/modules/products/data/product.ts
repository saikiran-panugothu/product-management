import { Product } from '../interface/product.interface';

export const products: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    category: 'Electronics',
    inStock: true,
    description: 'High-performance laptop for work and gaming',
    discount: 0,
  },
  {
    id: 2,
    name: 'Mouse',
    price: 29.99,
    category: 'Electronics',
    inStock: true,
    description: 'Wireless optical mouse',
    discount: 5,
  },
  {
    id: 3,
    name: 'Keyboard',
    price: 59.99,
    category: 'Electronics',
    inStock: false,
    description: 'Mechanical gaming keyboard',
    discount: 10,
  },
];
