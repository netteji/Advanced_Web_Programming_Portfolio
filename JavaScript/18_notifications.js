const q = [];
const push = (text, priority) => {
    q.push({
        text, priority
    });
    q.sort((a, b) => b.priority - a.priority);
};
push("info", 1);
push("alert", 5);
console.log(q.shift());
