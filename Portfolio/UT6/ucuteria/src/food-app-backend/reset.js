// Restaura db.json copiando seed.json (los datos iniciales)
const fs = require("fs");
const path = require("path");

fs.copyFileSync(path.join(__dirname, "seed.json"), path.join(__dirname, "db.json"));
console.log("db.json restaurado desde seed.json");
