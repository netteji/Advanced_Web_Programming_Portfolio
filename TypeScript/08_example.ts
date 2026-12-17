export {};
type Route = '/' | '/about';
const routes: Record<Route, () => string> = {
    '/': () => 'Home', '/about': () => 'About'
};
console.log(routes['/about']());
