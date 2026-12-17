export {};
class Inventory {
    constructor(private qty: number) {
    }
    take(n: number) {
        if (n <= 0 || n > this.qty)
            return false;
        this.qty -= n;
        return true;
    }
}
console.log(new Inventory(10).take(3));
