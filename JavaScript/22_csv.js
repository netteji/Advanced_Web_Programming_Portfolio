const escape = v => '"' + String(v).replaceAll('"', '""') + '"';
console.log([["name", "value"], ["a,b", 2]].map(r => r.map(escape).join(",")).join("\n"));
