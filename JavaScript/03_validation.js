const rules = {
    email: v => /^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(v), age: v => Number.isInteger(v) && v >= 18
};
console.log(Object.keys(rules).filter(k => !rules[k]({
    email: "bad", age: 20
}[k])));
