const fs = require("node:fs");
console.log(fs.statSync(__filename).size);
