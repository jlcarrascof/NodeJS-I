const fs = require('fs');

function readMyFile(route, cb) {
    fs.readFile(route, (err, data) => {
        cb(data.toString())
    })
}

function writeMyFile(route, content, cb) {
    fs.writeFile(route, content, function (err) {
        if (err) {
            console.error(`I couldn't write the file`, err);
        } else {
            console.log(`I could write the file`);
        }
    })
}

function deleteFile(route, cb) {
    fs.unlink(route, cb);
}

// writeMyFile(__dirname + '/myNewFile.txt', `The coño of ñoño has one moño`, console.log)

// readMyFile(__dirname + '/myfile.txt', console.log);

deleteFile(__dirname + '/myNewFile.txt', console.log);