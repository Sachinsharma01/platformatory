import { useState, useEffect } from 'react';
import { cartAPI } from '../services/api';

export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    description: string | null;
    price: number;
    imageUrl: string | null;
    stock: number;
  };
}

export interface Cart {
  id: number;
  userId: number;
  items: CartItem[];
}

export interface CartResponse {
  message: string;
  data: Cart | null;
}

export const useCart = (userId: number) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const response: CartResponse = await cartAPI.getCart(userId);
      setCart(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch cart');
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchCart();
    }
  }, [userId]);

  const addItemToCart = async (productId: number, quantity: number) => {
    try {
      setError(null);
      await cartAPI.addItemToCart({ productId, quantity }, cart?.id);
      await fetchCart(); // Refresh cart data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item to cart');
      throw err;
    }
  };

  const updateItemQuantity = async (itemId: number, quantity: number) => {
    try {
      setError(null);
      await cartAPI.updateItemQuantity(itemId, quantity);
      await fetchCart(); // Refresh cart data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item quantity');
      throw err;
    }
  };

  const removeItemFromCart = async (itemId: number) => {
    try {
      setError(null);
      await cartAPI.removeItemFromCart(itemId);
      await fetchCart(); // Refresh cart data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove item from cart');
      throw err;
    }
  };

  return {
    cart,
    loading,
    error,
    addItemToCart,
    updateItemQuantity,
    removeItemFromCart,
    refetch: fetchCart,
  };
};
