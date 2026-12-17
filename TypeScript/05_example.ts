export {};
type Shape = {
    kind: 'circle';
    r: number;
} | {
    kind: 'square';
    s: number;
};
function area(s: Shape) {
    return s.kind === 'circle' ? Math.PI * s.r ** 2 : s.s ** 2;
}
console.log(area({
    kind: 'circle', r: 2
}));
