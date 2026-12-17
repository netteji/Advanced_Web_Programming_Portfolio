const merge = a => a.sort((x, y) => x[0] - y[0]).reduce((r, x) => {
    const last = r.at(-1);
    if (last && last[1] >= x[0])
        last[1] = Math.max(last[1], x[1]);
    else
        r.push([...x]);
    return r;
}, []);
console.log(merge([[1, 4], [3, 8], [10, 12]]));
