// Product type definition
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

// Form data type definition
export interface OrderFormData {
  name: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  productId: string;
  quantity: number;
  notes?: string;
}

// API response type definition
export interface ApiResponse {
  success: boolean;
  message: string;
  orderId?: string;
  error?: string;
}