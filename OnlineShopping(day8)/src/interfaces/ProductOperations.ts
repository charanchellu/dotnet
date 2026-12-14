import { Product } from "../models/Product";

/** Operations that an administrator must provide for product management. */
export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: string, productName: string, price: number): boolean;
    deleteProduct(productId: string): boolean;
}
