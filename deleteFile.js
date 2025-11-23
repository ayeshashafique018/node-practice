const fs = require('fs');

fs.unlink('unwanted.txt', (err) => {
    if (err) throw err;
    console.log('File deleted!');
});
