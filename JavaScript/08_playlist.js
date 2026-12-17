class Playlist {
    constructor(items) {
        this.items = items;
        this.i = 0;
    }
    next() {
        this.i = (this.i + 1) % this.items.length;
        return this.items[this.i];
    }
}
console.log(new Playlist(["a", "b"]).next());
