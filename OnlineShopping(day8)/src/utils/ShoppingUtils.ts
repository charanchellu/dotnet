/**
 * Namespaced shopping helpers. This namespace is exported from an ES module,
 * so it can be imported by other TypeScript modules.
 */
export namespace ShoppingUtils {
    const couponRates: Record<string, number> = {
        SAVE10: 10,
        SAVE20: 20
    };

    let orderSequence = 0;

    /** Returns the discount amount for a supported coupon code. */
    export function calculateDiscount(subtotal: number, couponCode?: string): number {
        if (!Number.isFinite(subtotal) || subtotal < 0) {
            throw new Error("Subtotal must be a valid, non-negative number.");
        }

        const rate = couponCode ? (couponRates[couponCode.trim().toUpperCase()] ?? 0) : 0;
        return Number((subtotal * rate / 100).toFixed(2));
    }

    /** Returns the final amount after subtracting a discount amount. */
    export function calculateTotal(subtotal: number, discountAmount = 0): number {
        if (!Number.isFinite(subtotal) || subtotal < 0 ||
            !Number.isFinite(discountAmount) || discountAmount < 0 || discountAmount > subtotal) {
            throw new Error("Subtotal or discount amount is invalid.");
        }
        return Number((subtotal - discountAmount).toFixed(2));
    }

    /** Generates a readable, sequential order ID for this application run. */
    export function generateOrderId(): string {
        orderSequence += 1;
        return `ORD-${Date.now()}-${String(orderSequence).padStart(3, "0")}`;
    }
}
