function itBreaks() {
    return 3 + z;
}

try {
    itBreaks();
} catch (err) {
    console.error('Something is broken');
    console.error(err.message);
}

console.log('This message is at the end');