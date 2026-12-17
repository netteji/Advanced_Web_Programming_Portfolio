const throttle = (fn, ms) => {
    let last = -Infinity;
    return (...a) => {
        const now = Date.now();
        if (now - last >= ms) {
            last = now;
            fn(...a);
        }
    };
};
const f = throttle(console.log, 100);
f(1);
f(2);
