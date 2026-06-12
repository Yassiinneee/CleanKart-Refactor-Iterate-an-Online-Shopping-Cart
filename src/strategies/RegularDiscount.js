/**
 * Regular customer discount.
 * Gives 10% discount if total exceeds $100.
 */

class RegularDiscount {

    applyDiscount(total) {

        if (total > 100) {
            return total * 0.90;
        }

        return total;
    }
}

module.exports = RegularDiscount;