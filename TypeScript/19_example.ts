export {};
type Result<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    error: string;
};
function divide(a: number, b: number): Result<number> {
    return b === 0 ? {
        ok: false, error: 'zero'
    } : {
        ok: true, value: a / b
    };
}
console.log(divide(4, 2));
