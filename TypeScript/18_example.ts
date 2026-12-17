export {};
class LRU<K, V> {
    private m = new Map<K, V>();
    constructor(private cap: number) {
    }
    set(k: K, v: V) {
        this.m.delete(k);
        this.m.set(k, v);
        if (this.m.size > this.cap) {
            const first = this.m.keys().next();
            if (!first.done)
                this.m.delete(first.value);
        }
    }
    get(k: K) {
        if (!this.m.has(k))
            return undefined;
        const v = this.m.get(k)!;
        this.set(k, v);
        return v;
    }
}
const c = new LRU<number, string>(2);
c.set(1, 'a');
console.log(c.get(1));
