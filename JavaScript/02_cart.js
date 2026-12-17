const cart = new Map();
const add = (id, price) => {
    const old = cart.get(id);
    cart.set(id, {
        price, qty: (old?.qty ?? 0) + 1
    });
};
add("a", 20);
add("a", 20);
console.log([...cart.values()].reduce((s, x) => s + x.price * x.qty, 0));
