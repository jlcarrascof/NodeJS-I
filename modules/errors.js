function anotherFunction() {
    itBreaks();
}

function itBreaks() {
    return 3 + z;
}

function itBreaksAsync() {
    setTimeout(function () {
        return 3 + z;
    })
}

try {
    // anotherFunction();
    itBreaksAsync();
} catch (err) {
    console.error('Something is broken');
    console.error(err.message);
    console.log('But nothing happens. We caught it!')
}

console.log('This message is at the end');