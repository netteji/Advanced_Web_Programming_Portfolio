const days = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
console.log(days(2024, 2));
