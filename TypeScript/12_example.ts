export {};
async function queue<T>(tasks: (() => Promise<T>)[]) {
    const out: T[] = [];
    for (const task of tasks)
        out.push(await task());
    return out;
}
queue([async () => 1, async () => 2]).then(console.log);
