import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

/** Admin inherits from User and implements all ProductOperations methods. */
export class Admin extends User implements ProductOperations {
    private readonly products: Product[] = [];

    constructor(userId: string, name: string, email: string) {
        super(userId, name, email, "Admin");
    }

    public displayRole(): string {
        return `${this.getProfileSummary()} has the ${this.role} role.`;
    }

    public addProduct(product: Product): void {
        if (this.products.some((item) => item.id === product.id)) {
            throw new Error(`A product with ID ${product.id} already exists.`);
        }
        this.products.push(product);
        console.log(`Product added: ${product.getDetails()}`);
    }

    public updateProduct(productId: string, productName: string, price: number): boolean {
        const product = this.products.find((item) => item.id === productId);
        if (!product) {
            console.log(`Product ${productId} was not found.`);
            return false;
        }

        // Product setters enforce validation and keep fields encapsulated.
        product.name = productName;
        product.unitPrice = price;
        console.log(`Product updated: ${product.getDetails()}`);
        return true;
    }

    public deleteProduct(productId: string): boolean {
        const productIndex = this.products.findIndex((item) => item.id === productId);
        if (productIndex === -1) {
            console.log(`Product ${productId} was not found.`);
            return false;
        }

        const [deletedProduct] = this.products.splice(productIndex, 1);
        console.log(`Product deleted: ${deletedProduct.getDetails()}`);
        return true;
    }

    public getProducts(): Product[] {
        return [...this.products];
    }
}
