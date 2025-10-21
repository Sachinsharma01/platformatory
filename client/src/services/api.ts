const API_BASE_URL = 'http://localhost:3000/api';

// Generic API call function with Auth0 token support
const apiCall = async (endpoint: string, options: RequestInit = {}, token?: string) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Add Authorization header if token is provided
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const defaultOptions: RequestInit = {
    headers,
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    throw new Error(`API call failed: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
};

// Products API
export const productsAPI = {
  getProducts: async (params?: {
    limit?: number;
    offset?: number;
    q?: string;
    sortBy?: string;
    sortOrder?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());
    if (params?.q) queryParams.append('q', params.q);
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
    
    const queryString = queryParams.toString();
    const endpoint = `/products${queryString ? `?${queryString}` : ''}`;
    
    return apiCall(endpoint);
  },

  getProductById: async (id: number) => {
    return apiCall(`/products/${id}`);
  },
};

// Cart API
export const cartAPI = {
  getCart: async (userId: number) => {
    return apiCall(`/cart?userId=${userId}`);
  },

  addItemToCart: async (data: {
    productId: number;
    quantity: number;
    create?: boolean;
  }, cartId?: number) => {
    const endpoint = cartId ? `/cart/${cartId}` : '/cart';
    return apiCall(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateItemQuantity: async (itemId: number, quantity: number) => {
    return apiCall(`/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  removeItemFromCart: async (itemId: number) => {
    return apiCall(`/cart/${itemId}`, {
      method: 'DELETE',
    });
  },
};

// Auth API (for future use)
export const authAPI = {
  login: async (email: string, password: string) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register: async (userData: {
    email: string;
    password: string;
    name: string;
  }) => {
    return apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
};

export default {
  products: productsAPI,
  cart: cartAPI,
  auth: authAPI,
};
