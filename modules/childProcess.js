const { exec, spawn } = require('child_process');
const { stdout, stderr } = require('process');
/*
exec('ls -la', (err, stdout, stderr) => {
    if (err) {
        console.error(err);
        return false;
    }

    console.log(stdout);
})
*/

/*
exec('node modules/console.js', (err, stdout, stderr) => {
    if (err) {
        console.error(err);
        return false;
    }

    console.log(stdout);
})
*/

let myProcess = spawn('ls', ['-la']);

console.log(myProcess.pid);
console.log(myProcess.connected);

myProcess.stdout.on('data', function (myData) {
    console.log('Is it killed?');
    console.log(myProcess.killed);
    console.log(myData.toString());
})

myProcess.on('exit', function () {
    console.log('The process is finished');
    console.log(myProcess.killed);
})