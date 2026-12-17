export {};
type Order = 'pending' | 'paid' | 'shipped';
const transitions: Record<Order, Order[]> = {
    pending: ['paid'], paid: ['shipped'], shipped: []
};
console.log(transitions.pending.includes('paid'));
