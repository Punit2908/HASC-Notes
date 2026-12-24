# **Node.js Buffers & Streams**

## **1. What is a Buffer?**

A **Buffer** is a special type of **Uint8Array** in Node.js used to represent a fixed length sequence of bytes.

Buffers are used to handle **binary data** — raw bytes — such as images, files, audio, video, and network packets. Unlike regular strings (which store characters), buffers store **bytes (0–255)** directly in memory.

> **Key Point:** Node.js tries to avoid creating unnecessary copies of data by operating on raw binary data using Buffers.

---

## **2. Creating Buffers**

### **a) `Buffer.from()`**

Creates a buffer from a string, array, or another buffer. This is the **recommended** way to create a buffer.

```js
const buffer = Buffer.from('Hello World');
```

### **b) `Buffer.alloc()`**

Creates a buffer of a specified size and **initializes it with zeros**. Safe when you don't want leftover memory data.

```js
const buffer2 = Buffer.alloc(10); // 10 bytes, all set to 0
console.log(buffer2); // <Buffer 00 00 00 00 00 00 00 00 00 00>
```

### **c) `Buffer.allocUnsafe()`**

Creates a buffer of a specified size **without initializing it**. It may contain random leftover data from memory, making it faster but unsafe if not fully overwritten.

```js
const buffer3 = Buffer.allocUnsafe(10); // uninitialized memory
console.log(buffer3); // <Buffer ...random bytes...>
```

| Method                 | Initialized?              | Speed  | Use when                             |
| ---------------------- | ------------------------- | ------ | ------------------------------------ |
| `Buffer.alloc()`       | Yes — filled with 0       | Slower | You need a clean, predictable buffer |
| `Buffer.allocUnsafe()` | No — may contain old data | Faster | You will overwrite every byte        |

---

## **3. Reading & Inspecting Buffers**

```js
const buffer = Buffer.from('Hello World');

console.log(buffer); // <Buffer 48 65 6c 6c 6f ...>
console.log(buffer.toString()); // "Hello World"
console.log(buffer.length); // 11 (number of bytes)
console.log(buffer[0]); // 72 (decimal value of byte 'H')
```

- `buffer` printed directly shows the **raw bytes in hexadecimal**.
- `buffer.toString()` converts bytes back to a readable UTF-8 string.
- `buffer.length` returns the number of **bytes** (not characters).
- `buffer[0]` accesses a single byte by index — `72` is the decimal value of `'H'` in ASCII/UTF-8.

> **Note:** Each character in "Hello World" is 1 byte, so `buffer.length` is 11. Multi-byte characters (e.g., emoji, Hindi text) take **more than 1 byte** each.

### **Creating a Buffer from an Array**

```js
const buffer4 = Buffer.from([1, 2, 3, 4, 5]);
console.log(buffer4); // <Buffer 01 02 03 04 05>
```

---

## **4. Buffers are Mutable**

Buffers can be modified after creation — changing one byte updates the underlying data.

```js
buffer4[0] = 10;
console.log(buffer4); // <Buffer 0a 02 03 04 05>
console.log(buffer4.toString('hex')); // "0a02030405"
```

> **Important:** Because buffers are mutable views over memory, operations that create multiple buffers may share memory. Always be careful when passing buffers between functions.

---

## **5. What are Streams?**

A **stream** allows you to process data **piece by piece** instead of loading everything into memory at once.

Streams are essential for handling **large files or continuous data** (like video, network data, logs) without crashing due to insufficient memory.

### **Types of Streams**

| Type          | Direction                  | Description                                                            |
| ------------- | -------------------------- | ---------------------------------------------------------------------- |
| **Readable**  | Source → your program      | Data that can be read (e.g., a file, HTTP request body)                |
| **Writable**  | Your program → destination | Data that can be written (e.g., a file, HTTP response)                 |
| **Duplex**    | Both directions            | Data can be both read and written (e.g., TCP sockets)                  |
| **Transform** | Read → modify → write      | Data is modified while passing through (e.g., compression, encryption) |

---

## **6. Readable Stream Example**

```js
import fs from 'node:fs';

const stream = fs.createReadStream('large.txt', {
  encoding: 'utf8',
  highWaterMark: 10,
});

stream.on('data', (chunk) => {
  console.log('Received chunk:');
  console.log(chunk);
});

stream.on('end', () => {
  console.log('File reading completed!');
});

stream.on('error', (error) => {
  console.log('Error:', error.message);
});
```

### **What each part does**

- `fs.createReadStream("large.txt", {...})` — creates a readable stream from a file.
- `encoding: "utf8"` — tells Node.js to decode the raw bytes into readable text.
- `highWaterMark: 10` — the internal buffer size threshold (in bytes). The stream reads in chunks; Node pauses reading when the buffer reaches this size and resumes when it drains.
- `"data"` event — emitted every time a new chunk of data is available. The callback receives the chunk (a `Buffer` by default, or a string if `encoding` is set).
- `"end"` event — emitted when there is no more data to read.
- `"error"` event — emitted if something goes wrong (file missing, permissions, etc.). Always handle it.

> **Chunk size note:** `highWaterMark` is a _hint_ — the actual chunk size may be larger, especially for files. It controls buffering, not an exact split size.

---

## **7. Writable Stream Example**

```js
const writeStream = fs.createWriteStream('output.txt');

writeStream.write('Hello, \n');
writeStream.write('World!');
writeStream.end();

writeStream.on('finish', () => {
  console.log('Write operation completed!');
});

writeStream.on('error', (error) => {
  console.log('Error:', error.message);
});
```

### **What each part does**

- `fs.createWriteStream("output.txt")` — creates a writable stream to a file.
- `writeStream.write(data)` — queues data to be written. Can be called multiple times.
- `writeStream.end()` — signals that no more data will be written and closes the stream.
- `"finish"` event — emitted when all queued data has been flushed to the underlying system.
- `"error"` event — emitted on write failures.

---

## **8. Piping Streams & `pipeline()`**

The simplest way to connect a readable stream to a writable stream is `.pipe()`:

```js
readStream.pipe(writeStream);
```

**Problem with `pipe()`:** it connects the streams but has **no built-in error handling** — if one stream fails, the others may keep running or hang, and cleanup is manual.

### **The `pipeline()` Solution**

`pipeline()` from `node:stream/promises` connects multiple streams, handles errors automatically, and cleans up all streams if any one fails.

```js
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';

const readStream = fs.createReadStream('large.txt');
const writeStream = fs.createWriteStream('copy.txt');

async function copyFile() {
  try {
    await pipeline(readStream, writeStream);
    console.log('File copied successfully!');
  } catch (error) {
    console.log('Error:', error.message);
  }
}

copyFile();
```

### **Why `pipeline()` is better**

- Handles errors and cleanup **automatically**.
- Returns a **Promise** — easy to `await` inside `async/await`.
- Can chain **multiple streams** together (e.g., read → compress → write).
- More modern and readable than manual `.pipe()` chains.

---

## **9. Backpressure — The Most Important Stream Concept**

Backpressure happens when a **readable stream produces data faster than a writable stream can consume it**.

### **The Problem Scenario**

```
Readable stream (fast)  -->  Writable stream (slow)
        |                            |
   produces data rapidly        consumes data slowly
        |                            |
        +---- data piles up ------->+
              in internal buffer
              (RAM fills up!)
```

Imagine:

- A readable stream produces data **very quickly** (e.g., reading a huge file from SSD).
- A writable stream consumes data **slowly** (e.g., uploading to a network with limited bandwidth).

If the readable stream keeps producing data faster than the writable stream can handle, **data starts accumulating in memory** — eventually causing memory exhaustion or crashes.

### **How Node.js Handles It**

Node.js streams have a built-in mechanism to apply **backpressure**:

1. Each stream has an internal buffer with a `highWaterMark` limit.
2. When `write()` returns `false`, it means the buffer is full — the readable stream should **pause** producing data.
3. When the writable stream drains its buffer, it emits a `"drain"` event — the readable stream can **resume**.
4. With `.pipe()` or `pipeline()`, this pause/resume logic is handled **automatically**.

```js
// Manual backpressure handling (what pipe() does for you):
const canContinue = writableStream.write(chunk);
if (!canContinue) {
  readableStream.pause();
  writableStream.once('drain', () => readableStream.resume());
}
```

> **Key Takeaways:**
>
> - Streams process data in **chunks**, not all at once — memory stays bounded.
> - `highWaterMark` controls the buffer threshold.
> - Backpressure prevents memory from filling up when producer and consumer speeds differ.
> - Always use `pipeline()` over manual `.pipe()` for automatic error handling.
> - Always handle the `"error"` event on every stream.
