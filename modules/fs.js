const fs = require('fs');

function readFile(route, cb) {
    fs.readFile(route, (err, data) => {
        cb(data.toString())
    })
}

readFile(__dirname + '/myfile.txt', console.log);