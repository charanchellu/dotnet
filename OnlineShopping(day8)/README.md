# Online Shopping Management System – Day 8

A console-based Online Shopping Management System implemented using **TypeScript**. It demonstrates object-oriented programming, inheritance, abstraction, encapsulation, interfaces, method overloading, access specifiers, generics, namespaces, and ES module imports/exports.

## Project structure

```text
OnlineShopping(day8)/
├── src/
│   ├── models/
│   │   ├── User.ts
│   │   ├── Customer.ts
│   │   ├── Admin.ts
│   │   ├── Product.ts
│   │   └── Order.ts
│   ├── interfaces/
│   │   └── ProductOperations.ts
│   ├── generics/
│   │   └── Storage.ts
│   ├── utils/
│   │   └── ShoppingUtils.ts
│   └── main.ts
├── package.json
└── tsconfig.json
```

## Requirements demonstrated

- **Abstract class and abstraction:** `User` defines the abstract `displayRole()` method and a shared `login()` method.
- **Inheritance:** `Customer` and `Admin` extend `User` and provide their own role descriptions.
- **Interface:** `Admin` implements `ProductOperations` with add, update, and delete operations.
- **Encapsulation:** `Product` stores its ID, name, and price in private fields. Public getters/setters validate values; a negative or invalid price is rejected.
- **Method overloading:** `Customer.placeOrder()` supports product name only, product plus quantity, and product plus quantity plus coupon code.
- **Access specifiers:** public members are used by the application, `Product` fields and customer order history are private, and `User.role` / `User.getProfileSummary()` are protected for subclasses.
- **Generics:** `Storage<T>` is used for `Product`, `Customer`, and `Order` objects.
- **Namespace:** `ShoppingUtils` provides discount calculation, total calculation, and order ID generation.
- **Modules:** classes, interfaces, and the namespace are exported and imported across separate TypeScript files.

## Run the application

Install Node.js, then open a terminal in this project folder and run:

```bash
npm install
npm run run
```

`npm run run` compiles the TypeScript source with `tsc` and executes the compiled program with Node.js. All application source files under `src/` are TypeScript (`.ts`). The JavaScript files in `dist/` are compiler-generated output and are not hand-written source code.

To compile without running:

```bash
npm run build
```

## Expected demonstration

The program creates an admin and customer, logs them in, manages products, displays the catalogue, places three orders using the overloaded method, stores products/customers/orders with generic storage, and prints discount and total calculations.

A valid coupon code `SAVE10` applies a 10% discount; `SAVE20` applies a 20% discount. Unknown coupon codes apply no discount.
