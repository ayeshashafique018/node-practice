const fs = require('fs');

fs.rename('oldname.txt', 'newname.txt', (err) => {
    if (err) throw err;
    console.log('File renamed!');
});
