# `fs` and `path` in Node.js

- **`fs` (File System)** works with files and folders: create, read, update and delete.
- **`path`** works with file *addresses* (text only). It doesn't touch the actual files.

Both are built into Node.js, so you don't need to install anything.

## 1. The `fs` module

It comes in three styles:

| Style | Example | Behaviour |
|---|---|---|
| Synchronous | `fs.readFileSync()` | Blocks other code until done |
| Callback | `fs.readFile()` | Runs a function when done |
| Promise | `fs/promises` | Used with `async/await` (**recommended**) |

```js
const fs = require('fs');

// Synchronous
const a = fs.readFileSync('notes.txt', 'utf8');

// Callback
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) return console.log(err.message);
  console.log(data);
});
```

### File methods

```js
const fs = require('fs/promises');

async function main() {
  await fs.writeFile('notes.txt', 'Hello');        // create or overwrite
  await fs.appendFile('notes.txt', '\nWorld');     // add at the end
  const data = await fs.readFile('notes.txt', 'utf8'); // read
  console.log(data);
  await fs.copyFile('notes.txt', 'backup.txt');    // copy
  await fs.rename('backup.txt', 'old.txt');        // rename or move
  await fs.unlink('old.txt');                      // delete
}

main().catch(console.error);
```

### Folder methods

```js
// use these inside an async function
await fs.mkdir('data/images', { recursive: true });  // create nested folders
const files = await fs.readdir('data');              // list contents
await fs.rm('data', { recursive: true, force: true }); // delete folder and everything in it
```

⚠️ `rm` with `recursive: true` deletes permanently, so check the path first.

### Information and other methods

```js
const info = await fs.stat('notes.txt');
info.isFile();       // true
info.isDirectory();  // false
info.size;           // size in bytes

await fs.access('notes.txt'); // throws an error if not accessible
```

- `existsSync(path)` (from `require('fs')`) returns `true` or `false`.
- `watch(path, callback)` (from `require('fs')`) runs your function when a file changes.
- `createReadStream()` and `createWriteStream()` handle **large files** piece by piece.

```js
const fs = require('fs');
fs.createReadStream('big.mp4').pipe(fs.createWriteStream('copy.mp4'));
```

## 2. The `path` module

Windows uses `\` and Linux/Mac use `/`. `path` handles this for you.

```js
const path = require('path');
const file = '/home/user/docs/report.pdf';
```

| Method | What it does | Example result |
|---|---|---|
| `path.basename(file)` | File name | `report.pdf` |
| `path.basename(file, '.pdf')` | Name without extension | `report` |
| `path.dirname(file)` | Folder part | `/home/user/docs` |
| `path.extname(file)` | Extension | `.pdf` |
| `path.join('a', 'b', 'c.txt')` | Joins parts | `a/b/c.txt` |
| `path.resolve('a', 'b.txt')` | Full (absolute) path | `/current/folder/a/b.txt` |
| `path.normalize('a//b/../c')` | Cleans a messy path | `a/c` |
| `path.relative('/a/b', '/a/c')` | Route from first to second | `../c` |
| `path.isAbsolute('/a')` | Is it a full path? | `true` |
| `path.parse(file)` | Splits into an object | `{ root, dir, base, name, ext }` |
| `path.format(obj)` | Object back to a path | `/home/user/docs/report.pdf` |
| `path.sep` | Folder separator | `/` or `\` |

## 3. Using both together

```js
const fs = require('fs/promises');
const path = require('path');

async function saveLog(message) {
  const folder = path.join(__dirname, 'logs');
  await fs.mkdir(folder, { recursive: true });
  await fs.appendFile(path.join(folder, 'app.log'), message + '\n');
}

saveLog('Server started').catch(console.error);
```

`__dirname` is the folder containing the current script. In ES modules (`import` syntax), use `import.meta.dirname` (Node 20.11 or later).

**Easy way to remember:** `path` finds the *address*, and `fs` does the *work* at that address.