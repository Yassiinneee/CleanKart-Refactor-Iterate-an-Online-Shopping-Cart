/**
 * ShoppingCart Class
 * Stores products and calculates totals.
 */

class ShoppingCart {

    constructor(discountStrategy) {
        this.items = [];
        this.discountStrategy = discountStrategy;
    }

    /**
     * Add product to cart.
     */
    addProduct(product) {
        this.items.push(product);
    }

    /**
     * Calculate cart total before discount.
     */
    calculateRawTotal() {

        let total = 0;

        for (const item of this.items) {
            total += item.getSubtotal();
        }

        return total;
    }

    /**
     * Calculate total after discount.
     */
    calculateTotal() {

        const rawTotal = this.calculateRawTotal();

        return this.discountStrategy.applyDiscount(rawTotal);
    }

    /**
     * Display cart items.
     */
    displayItems() {

        console.log("\n===== SHOPPING CART =====");

        this.items.forEach(item => {

            console.log(
                `${item.name} | Qty: ${item.quantity} | Price: $${item.price} | Subtotal: $${item.getSubtotal()}`
            );

        });

        console.log("=========================");
    }
}

module.exports = ShoppingCart;