/**
 * Subject in Observer Pattern.
 * Manages subscribers.
 */

class ProductNotifier {

    constructor() {
        this.observers = [];
    }

    /**
     * Add subscriber.
     */
    subscribe(observer) {
        this.observers.push(observer);
    }

    /**
     * Remove subscriber.
     */
    unsubscribe(observer) {

        this.observers =
            this.observers.filter(
                item => item !== observer
            );
    }

    /**
     * Notify all customers.
     */
    notify(productName, newPrice) {

        this.observers.forEach(observer => {
            observer.update(productName, newPrice);
        });
    }
}

module.exports = ProductNotifier;