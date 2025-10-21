export interface Order {
    id: number;
    userId: number;
    total: number;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderItem {
    id?: number;
    orderId?: number;
    productId: number;
    quantity: number;
    price?: number;
}