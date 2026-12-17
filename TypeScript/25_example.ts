export {};
type Level = 'info' | 'error';
function log(level: Level, event: string) {
    console.log(JSON.stringify({
        level, event, time: new Date().toISOString()
    }));
}
log('info', 'started');
