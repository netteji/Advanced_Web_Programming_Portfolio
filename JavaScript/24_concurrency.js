async function pool(items, limit, fn) {
    let i = 0;
    const out = [];
    await Promise.all(Array.from({
        length: limit
    }, async () => {
        while (i < items.length) {
            const j = i++;
            out[j] = await fn(items[j]);
        }
    }));
    return out;
}
pool([1, 2, 3], 2, async (x) => x * x).then(console.log);
