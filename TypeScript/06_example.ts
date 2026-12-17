export {};
type State = 'idle' | 'running' | 'done';
const next: Record<State, State> = {
    idle: 'running', running: 'done', done: 'done'
};
console.log(next.idle);
