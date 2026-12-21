function anotherFunction() {
    return itBreaks();
}

function itBreaks() {
    return 3 + z;
}

try {
    anotherFunction();
} catch (err) {
    console.error('Something is broken');
    console.error(err.message);
    console.log('But nothing happens. We caught it!')
}

console.log('This message is at the end');