export {};
function page<T>(a: T[], n: number, size: number) {
    return a.slice((n - 1) * size, n * size);
}
console.log(page([1, 2, 3], 2, 2));
