export {};
async function request<T>(load: () => Promise<T>): Promise<T> {
    return load();
}
request(async () => ({
    id: 1
})).then(console.log);
