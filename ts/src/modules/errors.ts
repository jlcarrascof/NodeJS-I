function anotherFunction(): number {
    return itBreaks();
}

function itBreaks(): number {
    throw new Error('z is not defined');
}

function itBreaksAsync(cb: (err: Error) => void): void {
    setTimeout(function (): void {
        try {
            itBreaks();
        } catch (err: unknown) {
            console.error('Error on itBreaksAsync');
            cb(err instanceof Error ? err : new Error(String(err)));
        }
    });
}

try {
    // anotherFunction();
    itBreaksAsync(function (err: Error): void {
        console.log(err.message);
    });
} catch (err: unknown) {
    console.error('Something is broken');
    console.error(err instanceof Error ? err.message : String(err));
    console.log('But nothing happens. We caught it!');
}

console.log('This message is at the end');

export {};
