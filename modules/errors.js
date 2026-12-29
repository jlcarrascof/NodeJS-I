function anotherFunction() {
    itBreaks();
}

function itBreaks() {
    return 3 + z;
}

function itBreaksAsync(cb) {
    setTimeout(function () {
        try {
            return 3 + z;
        } catch (err) {
            console.error('Error on itBreaksAsync');
            cb(err);
        }
    })
}

try {
    // anotherFunction();
    itBreaksAsync(function (err) {
        console.log(err.message);
    });
} catch (err) {
    console.error('Something is broken');
    console.error(err.message);
    console.log('But nothing happens. We caught it!')
}

console.log('This message is at the end');