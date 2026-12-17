export {};
class Pricing {
    total(cents: number, qty: number) {
        return cents * qty;
    }
}
console.log(new Pricing().total(200, 3));
