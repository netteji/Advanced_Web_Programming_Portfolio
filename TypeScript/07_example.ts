export {};
type Handler = (s: string) => string;
const wrap = (next: Handler): Handler => s => next(s.trim());
console.log(wrap(s => s.toUpperCase())(' hi '));
