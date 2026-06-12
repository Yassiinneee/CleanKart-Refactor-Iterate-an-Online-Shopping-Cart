/**
 * Product Class
 * Represents a product in the shopping cart.
 */

class Product {

    constructor(builder) {
        this.name = builder.name;
        this.price = builder.price;
        this.quantity = builder.quantity;
        this.brand = builder.brand;
        this.color = builder.color;
        this.category = builder.category;
    }

    /**
     * Calculates subtotal for this product.
     */
    getSubtotal() {
        return this.price * this.quantity;
    }
}

module.exports = Product;