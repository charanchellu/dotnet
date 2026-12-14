/** Shape of an order created by a Customer. */
export interface Order {
    orderId: string;
    customerId: string;
    productName: string;
    quantity: number;
    subtotal: number;
    discount: number;
    total: number;
    couponCode?: string;
    createdAt: string;
}
