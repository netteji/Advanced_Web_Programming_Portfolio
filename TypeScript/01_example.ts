export {};
class Repo<T> {
    private rows = new Map<number, T>();
    save(id: number, v: T) {
        this.rows.set(id, v);
    }
    find(id: number) {
        return this.rows.get(id);
    }
}
const r = new Repo<string>();
r.save(1, 'Ada');
console.log(r.find(1));
