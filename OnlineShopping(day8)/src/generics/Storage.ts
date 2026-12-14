/** A reusable in-memory storage class that can hold any chosen data type. */
export class Storage<T> {
    private readonly items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public getItem(index: number): T {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new RangeError(`No item exists at index ${index}.`);
        }
        return this.items[index];
    }

    public getAllItems(): T[] {
        return [...this.items];
    }
}
