const rows = [{
        n: "A", v: 3
    }, {
        n: "B", v: 1
    }];
console.log(rows.filter(x => x.v > 0).sort((a, b) => a.v - b.v));
