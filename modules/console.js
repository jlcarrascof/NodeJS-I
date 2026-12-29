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
    console.group('Function 1');
    console.log('This is from function 1');
    console.log('This is too from function 1');
    function2();    
    console.log('We returned to function 1');
    console.groupEnd('Function 1');
}

function function2() {
    console.group('Function 2');
    console.log('Now we are at function 2');
    console.groupEnd('Function 2');
}

console.log(`Let's start with functions...`);
function1();

console.count('times');
console.count('times');
console.count('times');
console.countReset('times');
console.count('times');
