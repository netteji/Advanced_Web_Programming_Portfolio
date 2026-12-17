export {};
type Events = {
    saved: {
        id: number;
    };
};
class Bus {
    private f?: (v: Events['saved']) => void;
    on(f: (v: Events['saved']) => void) {
        this.f = f;
    }
    emit(v: Events['saved']) {
        this.f?.(v);
    }
}
const b = new Bus();
b.on(console.log);
b.emit({
    id: 1
});
