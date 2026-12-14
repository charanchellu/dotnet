/** Product demonstrates encapsulation with private fields and public accessors. */
export class Product {
    private productId: string;
    private productName: string;
    private price: number;

    constructor(productId: string, productName: string, price: number) {
        if (!productId.trim()) {
            throw new Error("Product ID cannot be empty.");
        }
        this.productId = productId;
        this.productName = productName;
        this.price = price; // The setter validates the initial price too.
    }

    public get id(): string {
        return this.productId;
    }

    public set id(value: string) {
        if (!value.trim()) {
            throw new Error("Product ID cannot be empty.");
        }
        this.productId = value.trim();
    }

    public get name(): string {
        return this.productName;
    }

    public set name(value: string) {
        const normalizedName = value.trim();
        if (!normalizedName) {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = normalizedName;
    }

    public get unitPrice(): number {
        return this.price;
    }

    public set unitPrice(value: number) {
        if (!Number.isFinite(value) || value < 0) {
            throw new Error("Product price must be a valid, non-negative number.");
        }
        this.price = Number(value.toFixed(2));
    }

    public getDetails(): string {
        return `${this.productId} | ${this.productName} | ₹${this.price.toFixed(2)}`;
    }
}
