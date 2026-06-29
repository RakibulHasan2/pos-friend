const fs = require('fs');
const old = fs.readFileSync('userController.js','utf8');
let bad = old.replace(/const User = require\('..\/\.\.\/src\/models\/userModel'\);
?
?.*?.bash.*/s,  ``);
fs.writeFileSync('userController.js.backup', old);
fs.writeFileSync('userController.js', bad);
console.log('Restored. Current first 200 chars:', bad.substring(0,200));
