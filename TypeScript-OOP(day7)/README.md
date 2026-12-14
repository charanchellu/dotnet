# TypeScript – Inheritance & Polymorphism

This practical demonstrates the main object-oriented programming concepts in TypeScript using classes, constructors, interfaces, `extends`, `implements`, `super()` and method overriding.

## Project structure

```text
TypeScript-OOP/
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
├── polymorphism/
│   └── method-overriding.ts
└── README.md
```

## Examples included

| File | Concept | Demonstration |
|---|---|---|
| `inheritance/single.ts` | Single inheritance | `Dog` extends `Animal` |
| `inheritance/multilevel.ts` | Multilevel inheritance | `Manager` extends `Employee`, which extends `Person` |
| `inheritance/hierarchical.ts` | Hierarchical inheritance | `Car` and `Bike` extend `Vehicle` |
| `inheritance/multiple.ts` | Multiple inheritance with interfaces | `SmartPhone` implements `Camera` and `MusicPlayer` |
| `inheritance/hybrid.ts` | Hybrid inheritance | Hierarchical class inheritance combined with multiple interfaces |
| `polymorphism/method-overriding.ts` | Runtime polymorphism | `Programmer` and `Manager` override `Employee.displayDetails()` |

> TypeScript does not support extending multiple classes. The multiple-inheritance example therefore uses multiple interfaces, as required. The hybrid example also uses interfaces to combine capabilities while retaining a single class inheritance chain.

## Prerequisites

Install Node.js and the TypeScript compiler. To install TypeScript globally:

```bash
npm install -g typescript
```

Check the installations:

```bash
node --version
tsc --version
```

## Compile all programs

Run these commands from the `TypeScript-OOP` folder:

```bash
tsc --target ES2020 --module commonjs --outDir dist inheritance/single.ts inheritance/multilevel.ts inheritance/hierarchical.ts inheritance/multiple.ts inheritance/hybrid.ts polymorphism/method-overriding.ts
```

## Execute the programs

```bash
node dist/inheritance/single.js
node dist/inheritance/multilevel.js
node dist/inheritance/hierarchical.js
node dist/inheritance/multiple.js
node dist/inheritance/hybrid.js
node dist/polymorphism/method-overriding.js
```

Each program is independent and prints its demonstration output in the terminal.

## Important note about the reference class diagrams

The reference image URL supplied with the assignment could not be opened in this workspace. The examples above use clear, standard class names and relationships to demonstrate every required inheritance and polymorphism concept. If the trainer's diagrams specify particular class names, attributes or method names, compare those labels with the examples and rename the sample members to match before submission.
