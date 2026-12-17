export {};
function isUser(v: unknown): v is {
    id: number;
} {
    return typeof v === 'object' && v !== null && 'id' in v && typeof v.id === 'number';
}
console.log(isUser({
    id: 1
}));
