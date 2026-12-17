export {};
class Subject<T> {
    private listeners = new Set<(v: T) => void>();
    subscribe(f: (v: T) => void) {
        this.listeners.add(f);
        return () => this.listeners.delete(f);
    }
    emit(v: T) {
        this.listeners.forEach(f => f(v));
    }
}
const s = new Subject<number>();
s.subscribe(console.log);
s.emit(4);
