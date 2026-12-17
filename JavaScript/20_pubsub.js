class Bus {
    handlers = new Map();
    on(k, f) {
        if (!this.handlers.has(k))
            this.handlers.set(k, new Set());
        this.handlers.get(k).add(f);
        return () => this.handlers.get(k).delete(f);
    }
    emit(k, v) {
        for (const f of this.handlers.get(k) ?? [])
            f(v);
    }
}
const b = new Bus();
b.on("x", console.log);
b.emit("x", 9);
