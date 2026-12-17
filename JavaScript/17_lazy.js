const memo = fn => {
    const cache = new Map();
    return x => {
        if (!cache.has(x))
            cache.set(x, fn(x));
        return cache.get(x);
    };
};
console.log(memo(x => x * x)(8));
