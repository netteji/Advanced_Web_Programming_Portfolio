class Store {
    constructor() {
        this.data = new Map();
    }
    set(k, v) {
        this.data.set(k, JSON.stringify(v));
    }
    get(k) {
        return JSON.parse(this.data.get(k) ?? "null");
    }
}
const s = new Store();
s.set("x", {
    a: 1
});
console.log(s.get("x"));
