import { useAuth } from '../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:3000/api';

// Generic authenticated API call function
const authenticatedApiCall = async (endpoint: string, options: RequestInit = {}, token?: string) => {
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

// Hook to get authenticated API functions
export const useAuthenticatedApi = () => {
  const { getAccessToken } = useAuth();

  const makeAuthenticatedCall = async (endpoint: string, options: RequestInit = {}) => {
    const token = await getAccessToken();
    return authenticatedApiCall(endpoint, options, token);
  };

  return {
    // Products API
    products: {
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
        
        return makeAuthenticatedCall(endpoint);
      },

      getProductById: async (id: number) => {
        return makeAuthenticatedCall(`/products/${id}`);
      },
    },

    // Cart API
    cart: {
      getCart: async (userId: number) => {
        return makeAuthenticatedCall(`/cart?userId=${userId}`);
      },

      addItemToCart: async (data: {
        productId: number;
        quantity: number;
        create?: boolean;
      }, cartId?: number) => {
        const endpoint = cartId ? `/cart/${cartId}` : '/cart';
        return makeAuthenticatedCall(endpoint, {
          method: 'POST',
          body: JSON.stringify(data),
        });
      },

      updateItemQuantity: async (itemId: number, quantity: number) => {
        return makeAuthenticatedCall(`/cart/${itemId}`, {
          method: 'PUT',
          body: JSON.stringify({ quantity }),
        });
      },

      removeItemFromCart: async (itemId: number) => {
        return makeAuthenticatedCall(`/cart/${itemId}`, {
          method: 'DELETE',
        });
      },
    },

    // Order API
    orders: {
      createOrder: async (orderData: {
        cartId?: number;
        items: Array<{
          productId: number;
          quantity: number;
          price: number;
        }>;
        shippingInfo: {
          firstName: string;
          lastName: string;
          address: string;
          city: string;
          postalCode: string;
          country: string;
          phone: string;
        };
        billingInfo: {
          paymentMethod: string;
        };
      }) => {
        return makeAuthenticatedCall('/orders', {
          method: 'POST',
          body: JSON.stringify(orderData),
        });
      },

      createCheckoutSession: async (orderId: number) => {
        return makeAuthenticatedCall('/payments/checkout-session', {
          method: 'POST',
          body: JSON.stringify({ orderId }),
        });
      },
    },
  };
};
