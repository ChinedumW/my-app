// Utility functions for managing inventory data in localStorage
export interface Product {
  name: string;
  sku: string;
  price: number;
  quantity: number;
  lowStock: boolean;
}

const STORAGE_KEY = 'inventory-products';

const initialProducts: Product[] = [
  {
    name: "Wireless Mouse",
    sku: "WM-001",
    price: 25.99,
    quantity: 50,
    lowStock: false,
  },
  {
    name: "Gaming Keyboard",
    sku: "GK-002",
    price: 89.99,
    quantity: 8,
    lowStock: true,
  },
  {
    name: "USB Cable",
    sku: "UC-003",
    price: 12.49,
    quantity: 120,
    lowStock: false,
  },
  {
    name: "Bluetooth Speaker",
    sku: "BS-004",
    price: 45.0,
    quantity: 15,
    lowStock: false,
  },
  {
    name: "Laptop Stand",
    sku: "LS-005",
    price: 35.99,
    quantity: 3,
    lowStock: true,
  },
  { name: "Webcam", sku: "WC-006", price: 65.5, quantity: 22, lowStock: false },
  {
    name: "Headphones",
    sku: "HP-007",
    price: 79.99,
    quantity: 7,
    lowStock: true,
  },
  {
    name: "Monitor",
    sku: "MN-008",
    price: 199.99,
    quantity: 5,
    lowStock: true,
  },
  {
    name: "External Hard Drive",
    sku: "EHD-009",
    price: 89.99,
    quantity: 12,
    lowStock: false,
  },
  {
    name: "Mouse Pad",
    sku: "MP-010",
    price: 15.99,
    quantity: 30,
    lowStock: false,
  },
  {
    name: "Webcam Cover",
    sku: "WCC-011",
    price: 9.99,
    quantity: 2,
    lowStock: true,
  },
  {
    name: "USB Hub",
    sku: "UH-012",
    price: 29.99,
    quantity: 18,
    lowStock: false,
  },
  {
    name: "Laptop Charger",
    sku: "LC-013",
    price: 49.99,
    quantity: 7,
    lowStock: true,
  },
  {
    name: "Wireless Earbuds",
    sku: "WE-014",
    price: 79.99,
    quantity: 25,
    lowStock: false,
  },
  {
    name: "Tablet",
    sku: "TB-015",
    price: 299.99,
    quantity: 4,
    lowStock: true,
  },
  {
    name: "Smartwatch",
    sku: "SW-016",
    price: 199.99,
    quantity: 10,
    lowStock: false,
  },
  {
    name: "Router",
    sku: "RT-017",
    price: 99.99,
    quantity: 6,
    lowStock: true,
  },
];

// Get products from localStorage or return initial data
export const getProducts = (): Product[] => {
  if (typeof window === 'undefined') return initialProducts;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialProducts;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return initialProducts;
  }
};

// Save products to localStorage
export const saveProducts = (products: Product[]): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Add a new product
export const addProduct = (product: Omit<Product, 'lowStock'>): Product => {
  const newProduct: Product = {
    ...product,
    lowStock: product.quantity < 10
  };

  const currentProducts = getProducts();
  const updatedProducts = [...currentProducts, newProduct];
  saveProducts(updatedProducts);

  return newProduct;
};

// Update an existing product
export const updateProduct = (sku: string, updates: Partial<Omit<Product, 'sku'>>): Product | null => {
  const currentProducts = getProducts();
  const productIndex = currentProducts.findIndex(p => p.sku === sku);

  if (productIndex === -1) return null;

  const updatedProduct = {
    ...currentProducts[productIndex],
    ...updates,
    lowStock: (updates.quantity ?? currentProducts[productIndex].quantity) < 10
  };

  const updatedProducts = [...currentProducts];
  updatedProducts[productIndex] = updatedProduct;
  saveProducts(updatedProducts);

  return updatedProduct;
};

// Delete a product
export const deleteProduct = (sku: string): boolean => {
  const currentProducts = getProducts();
  const filteredProducts = currentProducts.filter(p => p.sku !== sku);

  if (filteredProducts.length === currentProducts.length) return false;

  saveProducts(filteredProducts);
  return true;
};

// Check if SKU already exists
export const isSKUExists = (sku: string): boolean => {
  const products = getProducts();
  return products.some(p => p.sku === sku);
};