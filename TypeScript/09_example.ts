export {};
interface User {
    id: number;
    name: string;
    secret: string;
}
type PublicUser = Omit<User, 'secret'>;
const u: PublicUser = {
    id: 1, name: 'Ada'
};
console.log(u);
