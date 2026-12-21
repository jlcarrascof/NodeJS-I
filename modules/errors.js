function itBreaks() {
    return 3 + z;
}

try {
    itBreaks();
} catch (err) {
    console.error('Something is broken');
}
