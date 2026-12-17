const theme = (mode, system) => mode === "system" ? system : mode;
console.log(theme("system", "dark"));
