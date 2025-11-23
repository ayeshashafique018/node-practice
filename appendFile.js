const fs = require('fs');

fs.appendFile('output.txt', '\nAppended content', (err) => {
    if (err) throw err;
    console.log('Content appended!');
});
