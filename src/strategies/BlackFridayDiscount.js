/**
 * Black Friday discount strategy.
 * Gives 50% discount.
 */

class BlackFridayDiscount {

    applyDiscount(total) {
        return total * 0.50;
    }
}

module.exports = BlackFridayDiscount;