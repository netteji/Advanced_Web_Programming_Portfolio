export {};
class Bucket {
    private tokens = 3;
    take() {
        if (this.tokens === 0)
            return false;
        this.tokens--;
        return true;
    }
    refill() {
        this.tokens = Math.min(3, this.tokens + 1);
    }
}
const b = new Bucket();
console.log(b.take());
