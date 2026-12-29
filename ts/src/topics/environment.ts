const myname: string = process.env.MYNAME || 'noname';
const web: string = process.env.WEB || "I don't know";

console.log('Hello, ' + myname);
console.log('My website is ' + web);
