/**
 * Premium customers always receive 20% discount.
 */

class PremiumDiscount {

    applyDiscount(total) {
        return total * 0.80;
    }
}

module.exports = PremiumDiscount;