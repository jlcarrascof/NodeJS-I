// In TypeScript, it's also a good practice to use interfaces to define the shape of an object. 
interface TableData {
    a: number;
    b: string;
}

console.group('Kind of console');
console.log('Something ....');
console.info('Hello, info...');
console.error('Hello, error ....');
console.warn('Hello, warn...');
console.groupEnd(); // In TS the argument in groupEnd is optional, it closes the last opened group

// We type the variable 'table' as an array of 'TableData'
const table: TableData[] = [
    {
        a: 1,
        b: 'Z'
    },
    {
        a: 2,
        b: 'Another'
    }
];

console.log(table);
console.table(table);

// Functions ....

// We add the explicit return type ': void' to indicate that they do not return anything
function function1(): void {
    console.group('Function 1');
    console.log('This is from function 1');
    console.log('This is too from function 1');
    function2();    
    console.log('We returned to function 1');
    console.groupEnd();
}

function function2(): void {
    console.group('Function 2');
    console.log('Now we are at function 2');
    console.groupEnd();
}

console.log(`Let's start with functions...`);
function1();

console.count('times');
console.count('times');
console.count('times');
console.countReset('times');
console.count('times');