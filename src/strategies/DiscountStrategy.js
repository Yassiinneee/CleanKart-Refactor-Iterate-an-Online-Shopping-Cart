/**
 * Abstract Discount Strategy
 * Parent class for all discount types.
 */

class DiscountStrategy {

    applyDiscount(total) {
        return total;
    }
}

module.exports = DiscountStrategy;