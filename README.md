# Shopping Cart System Refactoring Project

## Overview

This project demonstrates the transformation of a basic and poorly structured Shopping Cart System into a clean, modular, maintainable, and scalable application through a series of refactoring iterations.

The objective is to apply software engineering best practices, clean code principles, and design patterns to improve code quality while keeping the application functional at every stage.

The project follows an Agile-inspired workflow:

**Analyze → Refactor → Test → Improve → Test Again**

---

# Project Objectives

The project focuses on:

* Identifying and eliminating code smells.
* Improving code readability and maintainability.
* Applying Object-Oriented Programming (OOP) principles.
* Reducing code duplication.
* Improving separation of concerns.
* Implementing industry-standard design patterns.
* Creating a scalable architecture for future enhancements.

---

# Initial Problems (Version 1)

The original implementation intentionally contained several issues:

### Code Smells Identified

* Poor variable naming (`n`, `q`, `p`)
* Long methods performing multiple responsibilities
* Hardcoded discount rules
* Global variables
* Tight coupling between components
* No abstraction
* No object-oriented structure
* Difficult maintenance and extension

Example:

```javascript
if(total > 100) {
    total = total - total * 0.1;
}
```

Business logic was directly embedded inside the cart calculation process.

---

# Refactoring Journey

## Version 1 — Initial Messy Code

Characteristics:

* Procedural programming style
* Global state
* Hardcoded business rules
* Limited scalability

Goal:

Understand existing problems before refactoring.

---

## Version 2 — Basic Refactoring

Refactoring techniques applied:

### Extract Method

Large methods were divided into smaller reusable methods.

### Rename Variables

Before:

```javascript
n
q
p
```

After:

```javascript
name
quantity
price
```

### Introduce Classes

Created:

* Product
* ShoppingCart

Benefits:

* Better readability
* Improved maintainability
* Clear separation of responsibilities

---

## Version 3 — Strategy Pattern

### Problem

The shopping cart needed to support multiple discount policies.

Without Strategy Pattern:

```javascript
if(customerType === "Regular") {
    ...
}
else if(customerType === "Premium") {
    ...
}
else if(customerType === "BlackFriday") {
    ...
}
```

This approach becomes difficult to maintain.

### Solution

Implemented the Strategy Pattern.

Discount strategies:

* RegularDiscount
* PremiumDiscount
* BlackFridayDiscount

Example:

```javascript
cart.calculateTotal();
```

Internally:

```javascript
discountStrategy.applyDiscount(total);
```

### Benefits

* Open/Closed Principle
* Flexible discount system
* Easy to add new discount types
* Cleaner code

---

## Version 4 — Observer Pattern

### Problem

Customers should be notified when product prices change.

Without Observer Pattern:

```javascript
sendEmail();
sendSMS();
sendPushNotification();
```

This creates strong dependencies.

### Solution

Implemented Observer Pattern.

Components:

#### Subject

* ProductNotifier

#### Observers

* Customer

Example:

```javascript
notifier.subscribe(customer);
notifier.notify("Laptop", 899);
```

### Benefits

* Loose coupling
* Event-driven architecture
* Easy addition of new notification channels
* Better scalability

---

## Version 5 — Builder Pattern

### Problem

Creating products with many attributes leads to large constructors.

Example:

```javascript
new Product(
  name,
  price,
  quantity,
  brand,
  color,
  category
);
```

As attributes grow, constructors become difficult to manage.

### Solution

Implemented Builder Pattern.

Example:

```javascript
const laptop = new ProductBuilder()
    .setName("Gaming Laptop")
    .setPrice(1500)
    .setQuantity(1)
    .setBrand("Dell")
    .setColor("Black")
    .setCategory("Gaming")
    .build();
```

### Benefits

* Fluent API
* Better readability
* Flexible object creation
* Reduced constructor complexity

---

# Project Structure

```text
shopping-cart-system/
│
├── src/
│   ├── models/
│   │   ├── Product.js
│   │   └── ShoppingCart.js
│   │
│   ├── strategies/
│   │   ├── DiscountStrategy.js
│   │   ├── RegularDiscount.js
│   │   ├── PremiumDiscount.js
│   │   └── BlackFridayDiscount.js
│   │
│   ├── observers/
│   │   ├── Customer.js
│   │   └── ProductNotifier.js
│   │
│   ├── builders/
│   │   └── ProductBuilder.js
│   │
│   └── app.js
│
├── README.md
├── report.txt
└── package.json
```

---

# Design Patterns Implemented

| Pattern  | Purpose                        |
| -------- | ------------------------------ |
| Strategy | Flexible discount calculations |
| Observer | Customer notification system   |
| Builder  | Flexible product creation      |

---

# Clean Code Principles Applied

## Single Responsibility Principle (SRP)

Each class has one clearly defined responsibility.

Examples:

* Product manages product data.
* ShoppingCart manages cart operations.
* ProductNotifier manages notifications.

---

## Open/Closed Principle (OCP)

New discount types can be added without modifying existing code.

Example:

```javascript
class StudentDiscount {
    applyDiscount(total) {
        return total * 0.85;
    }
}
```

---

## DRY (Don't Repeat Yourself)

Repeated logic was extracted into reusable methods.

---

## Meaningful Naming

Before:

```javascript
n
q
p
```

After:

```javascript
name
quantity
price
```

---

## Separation of Concerns

Business logic, notification logic, discount logic, and object construction are separated into dedicated modules.

---

# Installation

## Clone the Repository

```bash
git clone <repository-url>
```

## Navigate to the Project

```bash
cd shopping-cart-system
```

## Install Dependencies

```bash
npm install
```

---

# Running the Application

Start the application:

```bash
npm start
```

Or:

```bash
node src/app.js
```

---

# Sample Output

```text
===== SHOPPING CART =====

Apple | Qty: 5 | Price: $1.5 | Subtotal: $7.5
Orange | Qty: 4 | Price: $2 | Subtotal: $8

=========================

Total After Discount: $12.4

PRICE DROP ALERT:

Alice received notification:
Gaming Laptop price dropped to $899

Bob received notification:
Gaming Laptop price dropped to $899
```

---

# Future Improvements

Possible future enhancements:

* Database integration
* User authentication
* REST API
* Shopping cart persistence
* Email notification service
* SMS notification service
* Product inventory management
* Unit testing with Jest
* TypeScript migration

---

# Technologies Used

* JavaScript (ES6+)
* Node.js
* Object-Oriented Programming (OOP)
* Design Patterns
* Clean Code Principles

---

# Conclusion

This project demonstrates how a simple and poorly designed application can evolve into a professional, maintainable, and extensible software solution through systematic refactoring and the application of proven software design patterns.

The final implementation follows modern software engineering practices and serves as a practical example of clean architecture, design pattern usage, and continuous code improvement.

