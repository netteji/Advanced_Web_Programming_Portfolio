export {};
interface Clock {
    now(): number;
}
class Service {
    constructor(private clock: Clock) {
    }
    run() {
        return this.clock.now();
    }
}
console.log(new Service({
    now: () => 42
}).run());
