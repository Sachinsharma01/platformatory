import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useAuthenticatedApi } from '../services/authenticatedApi';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string;
  productId: number;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  imageUrl?: string;
  plan?: {
    name: string;
    price: number;
    description: string;
  };
  options?: {
    rollover: boolean;
    usaNumber: boolean;
    damageInsurance: boolean;
    activationFee: boolean;
    refundableDeposit: boolean;
  };
  subtotal: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartId: number | null;
  addToCart: (item: Omit<CartItem, 'id' | 'subtotal'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  isSaving: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [cartId, setCartId] = useState<number | null>(null);
  const { user } = useAuth();
  const authenticatedApi = useAuthenticatedApi();

  // Load cart from backend when user logs in
  React.useEffect(() => {
    const loadCartFromBackend = async () => {
      if (user) {
        try {
          // Use a numeric user ID for backend compatibility
          // You might need to create a mapping between Auth0 user ID and backend user ID
          const userId = 1; // For now, using a default user ID
          const response = await authenticatedApi.cart.getCart(userId);
          if (response.data) {
            setCartId(response.data.id);
            if (response.data.items && response.data.items.length > 0) {
              // Transform backend cart items to frontend format
              const transformedItems: CartItem[] = response.data.items.map((item: any) => ({
                id: `${item.productId}-${item.id}`,
                productId: item.productId,
                name: item.product.name,
                price: item.product.price,
                quantity: item.quantity,
                subtotal: item.product.price * item.quantity,
                imageUrl: item.product.imageUrl
              }));
              setCartItems(transformedItems);
              console.log('✅ Cart loaded from backend:', transformedItems.length, 'items');
            } else {
              setCartItems([]);
              console.log('✅ Empty cart loaded from backend');
            }
          } else {
            setCartItems([]);
            setCartId(null);
            console.log('✅ No cart found for user');
          }
        } catch (error) {
          console.error('❌ Failed to load cart from backend:', error);
          setCartItems([]);
          setCartId(null);
        }
      } else {
        // Clear cart when user logs out
        setCartItems([]);
        setCartId(null);
      }
    };

    loadCartFromBackend();
  }, [user]);

  const addToCart = async (item: Omit<CartItem, 'id' | 'subtotal'>) => {
    // Block adding to cart if user is not authenticated
    if (!user) {
      console.log('🚫 User not authenticated - cannot add to cart');
      return;
    }

    const id = `${item.productId}-${Date.now()}`;
    const subtotal = item.price * item.quantity;
    
    const newItem: CartItem = {
      ...item,
      id,
      subtotal
    };

    // Add to local state immediately for UI responsiveness
    const existingItem = cartItems.find(cartItem => cartItem.productId === item.productId);
    
    if (existingItem) {
      // Update existing item quantity
      setCartItems(prev => 
        prev.map(cartItem => 
          cartItem.productId === item.productId 
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity, subtotal: cartItem.price * (cartItem.quantity + item.quantity) }
            : cartItem
        )
      );
    } else {
      // Add new item
      setCartItems(prev => [...prev, newItem]);
    }

    // Save to backend
    setIsSaving(true);
    try {
      // Check if we need to create a new cart or add to existing cart
      const shouldCreateCart = cartId === null;
      
      if (shouldCreateCart) {
        // Create new cart and add item
        const response = await authenticatedApi.cart.addItemToCart({
          productId: item.productId,
          quantity: item.quantity,
          create: true
        });
        console.log('✅ New cart created and item added to backend:', response.data);
      } else {
        // Update existing cart - check if item already exists
        const existingItem = cartItems.find(cartItem => cartItem.productId === item.productId);
        
        if (existingItem) {
          // Update quantity of existing item
          const newQuantity = existingItem.quantity + item.quantity;
          const backendCartItemId = parseInt(existingItem.id.split('-')[1]);
          
          if (!isNaN(backendCartItemId)) {
            await authenticatedApi.cart.updateItemQuantity(backendCartItemId, newQuantity);
            console.log('✅ Existing item quantity updated in backend cart');
          }
        } else {
          // Add new item to existing cart
          const response = await authenticatedApi.cart.addItemToCart({
            productId: item.productId,
            quantity: item.quantity,
            create: false
          }, cartId);
          console.log('✅ New item added to existing backend cart:', response.data);
        }
      }
    } catch (error) {
      console.error('❌ Failed to save to backend:', error);
      // Revert local state changes if backend save fails
      const existingItem = cartItems.find(cartItem => cartItem.productId === item.productId);
      
      if (existingItem) {
        // Revert quantity update
        setCartItems(prev => 
          prev.map(cartItem => 
            cartItem.productId === item.productId 
              ? { ...cartItem, quantity: cartItem.quantity - item.quantity, subtotal: cartItem.price * (cartItem.quantity - item.quantity) }
              : cartItem
          )
        );
      } else {
        // Remove the newly added item
        setCartItems(prev => prev.filter(cartItem => cartItem.id !== id));
      }
      
      alert('Failed to add item to cart. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const removeFromCart = async (id: string) => {
    const itemToRemove = cartItems.find(item => item.id === id);
    
    // Remove from local state immediately
    setCartItems(prev => prev.filter(item => item.id !== id));

    // If user is authenticated, remove from backend
    if (user && itemToRemove) {
      try {
        // Extract the backend cart item ID from the frontend ID
        // Frontend ID format: "productId-backendCartItemId"
        const backendCartItemId = parseInt(id.split('-')[1]);
        
        if (!isNaN(backendCartItemId)) {
          await authenticatedApi.cart.removeItemFromCart(backendCartItemId);
          console.log('✅ Item removed from backend cart');
        } else {
          console.log('Could not extract backend cart item ID');
        }
      } catch (error) {
        console.error('❌ Failed to remove from backend:', error);
        // Add item back to local state if backend removal fails
        if (itemToRemove) {
          setCartItems(prev => [...prev, itemToRemove]);
        }
        alert('Failed to remove item from cart. Please try again.');
      }
    }
  };

  const updateQuantity = async (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    // Update local state immediately
    setCartItems(prev => 
      prev.map(item => 
        item.id === id 
          ? { 
              ...item, 
              quantity, 
              subtotal: (item.price + (item.plan?.price || 0)) * quantity 
            }
          : item
      )
    );

    // If user is authenticated, update backend
    if (user) {
      try {
        // Extract the backend cart item ID from the frontend ID
        const backendCartItemId = parseInt(id.split('-')[1]);
        
        if (!isNaN(backendCartItemId)) {
          await authenticatedApi.cart.updateItemQuantity(backendCartItemId, quantity);
          console.log('✅ Item quantity updated in backend cart');
        } else {
          console.log('Could not extract backend cart item ID');
        }
      } catch (error) {
        console.error('❌ Failed to update quantity in backend:', error);
        alert('Failed to update item quantity. Please try again.');
      }
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.subtotal, 0);
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      cartId,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice,
      isSaving
    }}>
      {children}
    </CartContext.Provider>
  );
};
