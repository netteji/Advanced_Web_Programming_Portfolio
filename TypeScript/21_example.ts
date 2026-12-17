export {};
type Cents = number;
const sum = (a: Cents[]): Cents => a.reduce((s, v) => s + v, 0);
console.log(sum([100, -20]));
