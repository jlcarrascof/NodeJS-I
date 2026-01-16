import * as fs from 'fs';

function readMyFile(route: string, cb: (data: string) => void): void {
  fs.readFile(route, (err, data) => {
    if (err) {
      console.error(`Error reading file:`, err);
      return;
    }
    cb(data.toString());
  });
}

function writeMyFile(route: string, content: string, cb: (msg: string) => void): void {
  fs.writeFile(route, content, (err) => {
    if (err) {
      cb(`I couldn't write the file: ${err.message}`);
    } else {
      cb(`I could write the file`);
    }
  });
}

function deleteFile(route: string, cb: (err?: NodeJS.ErrnoException | null) => void): void {
  fs.unlink(route, cb);
}

// Ejemplos de uso:
// writeMyFile(__dirname + '/myNewFile.txt', `The coño of ñoño has one moño`, console.log);
// readMyFile(__dirname + '/myfile.txt', console.log);
// deleteFile(__dirname + '/myNewFile.txt', (err) => console.log(err ?? 'File deleted'));

