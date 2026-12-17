export {};
type Response<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    error: string;
};
const result: Response<number> = {
    ok: true, data: 42
};
console.log(result);
