console.group('Kind of console');
console.log('Something ....');
console.info('Hello, info...');
console.error('Hello, error ....');
console.warn('Hello, warn...');
console.groupEnd('Kind of console');
var table = [
    {
        a: 1,
        b: 'Z'
    },
    {
        a: 2,
        b: 'Another'
    }
]

console.log(table);
console.table(table);


// Functions ....

function function1() {
    function2();    
}

function function2() {
    //
}

console.log(`Let's start with functions...`);