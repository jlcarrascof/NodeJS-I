console.log('Hello world');

let i: number = 0;
setInterval(function (): void {
    console.log(i);
    i++;
    // console.log("I'm still alive");
    // if (i === 5) {
    //     console.log('Forcefully aborting the process');
    //     var a = 3 + z;
    // }
}, 1000);

console.log('This is the end of the script');
