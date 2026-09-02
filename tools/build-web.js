const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const src = path.join(root, 'web');
const out = path.join(root, 'www');
function copy(srcDir, dstDir) {
  fs.mkdirSync(dstDir, {recursive:true});
  for (const entry of fs.readdirSync(srcDir, {withFileTypes:true})) {
    const s = path.join(srcDir, entry.name), d = path.join(dstDir, entry.name);
    if (entry.isDirectory()) copy(s,d); else fs.copyFileSync(s,d);
  }
}
fs.rmSync(out, {recursive:true, force:true});
copy(src,out);
console.log(`Web build ready: ${out}`);
