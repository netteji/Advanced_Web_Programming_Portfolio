const routes = new Map([["/", () => "Home"], ["/about", () => "About"]]);
console.log((routes.get("/about") ?? (() => "404"))());
