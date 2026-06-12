/**
 * Observer
 * Receives notifications when a price changes.
 */

class Customer {

    constructor(name) {
        this.name = name;
    }

    update(productName, newPrice) {

        console.log(
            `${this.name} received notification: ${productName} price dropped to $${newPrice}`
        );
    }
}

module.exports = Customer;