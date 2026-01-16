const fs = require('fs');

function readFile(route, cb) {
    fs.readFile(route, (err, data) => {
        console.log(data.toString())
    })
}

readFile(__dirname + '/myfile.txt');