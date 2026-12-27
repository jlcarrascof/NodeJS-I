function hello(name: string, myCallback: (name: string) => void): void {
    setTimeout(function (): void {
        console.log('Hi, ' + name);
        myCallback(name);
    }, 1500);
}

function goodbye(name: string, secondCallback: () => void): void {
    setTimeout(function (): void {
        console.log('Goodbye, ' + name);
        secondCallback();
    }, 1000);
}

console.log('Init process');
hello('Javier', function (name: string): void {
    goodbye(name, function (): void {
        console.log('Finishing process');
    });
});

// hello('Javier', function() {})
// goodbye('Javier', function() {})
