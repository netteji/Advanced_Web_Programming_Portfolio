const page = (a, n, size) => ({
    items: a.slice((n - 1) * size, n * size), pages: Math.ceil(a.length / size)
});
console.log(page([1, 2, 3, 4, 5], 2, 2));
