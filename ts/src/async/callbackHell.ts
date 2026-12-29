function hello(name: string, myCallback: (name: string) => void): void {
    setTimeout(function (): void {
        console.log('Hi, ' + name);
        myCallback(name);
    }, 1500);
}

function talk(callbackTalk: () => void): void {
    setTimeout(function (): void {
        console.log('Bla bla bla...');
        callbackTalk();
    }, 1000);
}

function goodbye(name: string, secondCallback: () => void): void {
    setTimeout(function (): void {
        console.log('Goodbye, ' + name);
        secondCallback();
    }, 1000);
}

function conversation(name: string, times: number, callback: () => void): void {
    if (times > 0) {
        talk(function (): void {
            conversation(name, --times, callback);
        });
    } else {
        goodbye(name, callback);
    }
}

// --

console.log('Init process');
hello('Javier', function (name: string): void {
    conversation(name, 3, function (): void {
        console.log('Finishing process');
    });
});

export {};
