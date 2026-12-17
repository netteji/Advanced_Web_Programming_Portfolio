export {};
type Config = {
    readonly port: number;
    readonly debug: boolean;
};
const config: Config = {
    port: 8080, debug: false
};
console.log(config);
