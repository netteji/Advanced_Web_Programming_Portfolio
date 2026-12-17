export {};
interface Repository<T> {
    get(id: number): T | undefined;
}
const repo: Repository<string> = {
    get: id => id === 1 ? 'Ada' : undefined
};
console.log(repo.get(1));
