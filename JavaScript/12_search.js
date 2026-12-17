const index = new Map();
for (const [id, text] of [[1, "red shoes"], [2, "blue shoes"]])
    for (const w of text.split(" ")) {
        if (!index.has(w))
            index.set(w, new Set());
        index.get(w).add(id);
    }
console.log([...index.get("shoes")]);
