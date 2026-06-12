const ShoppingCart = require("./models/ShoppingCart");

const ProductBuilder =
    require("./builders/ProductBuilder");

const PremiumDiscount =
    require("./strategies/PremiumDiscount");

const ProductNotifier =
    require("./observers/ProductNotifier");

const Customer =
    require("./observers/Customer");

/*
|--------------------------------------------------------------------------
| STRATEGY PATTERN
|--------------------------------------------------------------------------
*/

const cart =
    new ShoppingCart(
        new PremiumDiscount()
    );

/*
|--------------------------------------------------------------------------
| BUILDER PATTERN
|--------------------------------------------------------------------------
*/

const apple =
    new ProductBuilder()
        .setName("Apple")
        .setPrice(1.5)
        .setQuantity(5)
        .setBrand("Fresh Farm")
        .setColor("Red")
        .setCategory("Fruit")
        .build();

const orange =
    new ProductBuilder()
        .setName("Orange")
        .setPrice(2)
        .setQuantity(4)
        .setBrand("Orange Farm")
        .setColor("Orange")
        .setCategory("Fruit")
        .build();

cart.addProduct(apple);
cart.addProduct(orange);

/*
|--------------------------------------------------------------------------
| DISPLAY CART
|--------------------------------------------------------------------------
*/

cart.displayItems();

console.log(
    "\nTotal After Discount: $",
    cart.calculateTotal()
);

/*
|--------------------------------------------------------------------------
| OBSERVER PATTERN
|--------------------------------------------------------------------------
*/

const notifier =
    new ProductNotifier();

const customer1 =
    new Customer("Alice");

const customer2 =
    new Customer("Bob");

notifier.subscribe(customer1);
notifier.subscribe(customer2);

console.log("\nPRICE DROP ALERT:");

notifier.notify(
    "Gaming Laptop",
    899
);