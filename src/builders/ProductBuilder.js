const Product = require("../models/Product");

/**
 * Builder Pattern
 * Creates Product objects step by step.
 */

class ProductBuilder {

    constructor() {

        this.name = "";
        this.price = 0;
        this.quantity = 1;
        this.brand = "";
        this.color = "";
        this.category = "";
    }

    setName(name) {
        this.name = name;
        return this;
    }

    setPrice(price) {
        this.price = price;
        return this;
    }

    setQuantity(quantity) {
        this.quantity = quantity;
        return this;
    }

    setBrand(brand) {
        this.brand = brand;
        return this;
    }

    setColor(color) {
        this.color = color;
        return this;
    }

    setCategory(category) {
        this.category = category;
        return this;
    }

    build() {
        return new Product(this);
    }
}

module.exports = ProductBuilder;