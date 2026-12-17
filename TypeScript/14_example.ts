export {};
type Metadata = {
    name: string;
    size: number;
};
function parse(v: Metadata) {
    return {
        ...v, extension: v.name.split('.').pop()
    };
}
console.log(parse({
    name: 'a.txt', size: 4
}));
