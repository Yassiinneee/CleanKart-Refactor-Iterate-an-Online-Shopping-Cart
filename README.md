# Shopping Cart Refactoring Project

## Description

This project demonstrates how a messy shopping cart system can be improved through multiple refactoring iterations and design patterns.

## Design Patterns Used

### Strategy Pattern

Used for discount calculations.

Available strategies:

- Regular Discount
- Premium Discount
- Black Friday Discount

### Observer Pattern

Used to notify customers when product prices change.

### Builder Pattern

Used to create Product objects step by step.

## Run Project

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm start
```

## Expected Output

```text
===== SHOPPING CART =====

Apple | Qty: 5 | Price: $1.5 | Subtotal: $7.5
Orange | Qty: 4 | Price: $2 | Subtotal: $8

=========================

Total After Discount: $12.4

PRICE DROP ALERT:

Alice received notification: Gaming Laptop price dropped to $899

Bob received notification: Gaming Laptop price dropped to $899
```