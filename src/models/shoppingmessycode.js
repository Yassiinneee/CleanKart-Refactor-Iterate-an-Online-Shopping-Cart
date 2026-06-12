// shoppingCart_v1.js

let items = [];

function addItem(name, quantity, price) {
    items.push({
        n: name,
        q: quantity,
        p: price
    });
}

function display() {

    let total = 0;

    for(let i = 0; i < items.length; i++) {

        console.log(
            items[i].n +
            " x " +
            items[i].q +
            " = " +
            (items[i].q * items[i].p)
        );

        total += items[i].q * items[i].p;
    }

    if(total > 100) {
        total = total - total * 0.1;
    }

    console.log("Total = " + total);
}

addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2);

display();