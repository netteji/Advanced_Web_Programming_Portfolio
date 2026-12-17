const listeners = new Set();
let state = 0;
listeners.add(console.log);
const set = v => {
    state = v;
    listeners.forEach(f => f(state));
};
set(5);
