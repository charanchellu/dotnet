import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./models/Order";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

console.log("====================================================");
console.log("          ONLINE SHOPPING MANAGEMENT SYSTEM         ");
console.log("====================================================\n");

// 1. Create an administrator and demonstrate inherited login behaviour.
const admin = new Admin("A001", "Aarav Admin", "aarav.admin@example.com");
console.log(admin.login());
console.log(admin.displayRole());
console.log(`Admin login state: ${admin.isLoggedIn()}\n`);

// 2. Admin demonstrates the ProductOperations interface: add, update, delete.
const mouse = new Product("P101", "Wireless Mouse", 799);
const keyboard = new Product("P102", "Mechanical Keyboard", 2499);
const monitor = new Product("P103", "HD Monitor", 12499);
const hub = new Product("P104", "USB-C Hub", 1899);

admin.addProduct(mouse);
admin.addProduct(keyboard);
admin.addProduct(monitor);
admin.addProduct(hub);
admin.updateProduct("P104", "Multiport USB-C Hub", 1999);
admin.deleteProduct("P101");

console.log("\nAvailable products:");
admin.getProducts().forEach((product) => console.log(`  ${product.getDetails()}`));

// 3. Customer inherits from User and can view the administrator's catalogue.
const customer = new Customer("C001", "Diya Customer", "diya.customer@example.com");
console.log(`\n${customer.login()}`);
console.log(customer.displayRole());
customer.setAvailableProducts(admin.getProducts());
console.log("\nCustomer product catalogue:");
customer.viewProducts().forEach((details) => console.log(`  ${details}`));

// 4. Demonstrate all three placeOrder overloads.
console.log("\nPlacing orders using all three method overloads:");
const orderOne: Order = customer.placeOrder("Mechanical Keyboard");
const orderTwo: Order = customer.placeOrder("HD Monitor", 2);
const orderThree: Order = customer.placeOrder("Multiport USB-C Hub", 1, "SAVE10");

// 5. Generic Storage<T> stores different data types safely.
const productStorage = new Storage<Product>();
admin.getProducts().forEach((product) => productStorage.addItem(product));

const customerStorage = new Storage<Customer>();
customerStorage.addItem(customer);

const orderStorage = new Storage<Order>();
[orderOne, orderTwo, orderThree].forEach((order) => orderStorage.addItem(order));

console.log("\nGeneric storage summary:");
console.log(`  Products stored: ${productStorage.getAllItems().length}`);
console.log(`  Customers stored: ${customerStorage.getAllItems().length}`);
console.log(`  Orders stored: ${orderStorage.getAllItems().length}`);
console.log(`  First stored customer: ${customerStorage.getItem(0).name}`);
console.log(`  First stored product: ${productStorage.getItem(0).name}`);

// 6. Call the namespace utilities directly from the application.
const sampleSubtotal = 2000;
const sampleDiscount = ShoppingUtils.calculateDiscount(sampleSubtotal, "SAVE20");
const sampleTotal = ShoppingUtils.calculateTotal(sampleSubtotal, sampleDiscount);
console.log("\nShopping utility demonstration:");
console.log(`  Generated order ID: ${ShoppingUtils.generateOrderId()}`);
console.log(`  Subtotal: ₹${sampleSubtotal.toFixed(2)}`);
console.log(`  SAVE20 discount: ₹${sampleDiscount.toFixed(2)}`);
console.log(`  Final total: ₹${sampleTotal.toFixed(2)}`);

console.log("\n====================================================");
console.log("                 DEMO COMPLETED                     ");
console.log("====================================================");
