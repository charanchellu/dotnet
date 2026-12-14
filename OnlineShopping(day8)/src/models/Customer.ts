import { User } from "./User";
import { Product } from "./Product";
import { Order } from "./Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

/** Customer inherits common user behaviour and demonstrates overloads. */
export class Customer extends User {
    private readonly orderHistory: Order[] = [];
    private availableProducts: Product[] = [];

    constructor(userId: string, name: string, email: string) {
        super(userId, name, email, "Customer");
    }

    public displayRole(): string {
        return `${this.getProfileSummary()} has the ${this.role} role.`;
    }

    public setAvailableProducts(products: Product[]): void {
        this.availableProducts = [...products];
    }

    public viewProducts(): string[] {
        return this.availableProducts.map((product) => product.getDetails());
    }

    // Overload signatures required by the practical assignment.
    public placeOrder(productName: string): Order;
    public placeOrder(productName: string, quantity: number): Order;
    public placeOrder(productName: string, quantity: number, couponCode: string): Order;

    // One implementation handles all three overload signatures.
    public placeOrder(productName: string, quantity = 1, couponCode?: string): Order {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new Error("Order quantity must be a positive whole number.");
        }

        const product = this.availableProducts.find(
            (item) => item.name.toLowerCase() === productName.trim().toLowerCase()
        );
        if (!product) {
            throw new Error(`Product '${productName}' is not available in the current catalogue.`);
        }

        const subtotal = Number((product.unitPrice * quantity).toFixed(2));
        const discount = ShoppingUtils.calculateDiscount(subtotal, couponCode);
        const total = ShoppingUtils.calculateTotal(subtotal, discount);

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName: product.name,
            quantity,
            subtotal,
            discount,
            total,
            ...(couponCode ? { couponCode } : {}),
            createdAt: new Date().toISOString()
        };

        this.orderHistory.push(order);
        console.log(
            `Order placed: ${order.orderId} | ${quantity} x ${product.name} | ` +
            `Subtotal ₹${subtotal.toFixed(2)} | Discount ₹${discount.toFixed(2)} | ` +
            `Total ₹${total.toFixed(2)}`
        );
        return order;
    }

    public getOrderHistory(): Order[] {
        return this.orderHistory.map((order) => ({ ...order }));
    }
}
