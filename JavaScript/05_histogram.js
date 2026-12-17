const bins = Array(5).fill(0);
for (const x of [1, 3, 8, 9, 12])
    bins[Math.min(4, Math.floor(x / 3))]++;
console.log(bins);
