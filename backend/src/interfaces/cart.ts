export interface Cart {
    id: number;
    userId: number;
    items: CartItem[];
    createdAt: Date;
    updatedAt: Date;
}

export interface CartItem {
    id: number;
    cartId: number;
    productId: number;
    quantity: number;
    createdAt: Date;
    updatedAt: Date;
}