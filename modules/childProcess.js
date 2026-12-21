const { exec } = require('child_process');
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

exec('node modules/console.js', (err, stdout, stderr) => {
    if (err) {
        console.error(err);
        return false;
    }

    console.log(stdout);
})