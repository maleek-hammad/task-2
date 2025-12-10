// 1. Write a function that logs the current file path and directory. (0.5 Grade)

const path = require("node:path");

function FilePathAndDir() {
  console.log({ File: __filename, Dir: __dirname });
}
FilePathAndDir();

// 2. Write a function that takes a file path and returns its file name. (0.5 Grade)

function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

// 3. Write a function that builds a path from an object (0.5 Grade)

function buildPath({ dir, name, ext }) {
  return path.join(dir, name + ext);
}

let result = buildPath({ dir: "/folder", name: "app", ext: ".js" });
console.log(result);

// 4. Write a function that returns the file extension from a given file path. (0.5 Grade)

function getFileExtension(filePath) {
  return path.extname(filePath);
}
console.log(getFileExtension("/docs/readme.md"));

// 5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)

function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePath("/home/app/main.js"));

// 6. Write a function that checks whether a given path is absolute. (0.5 Grade)

function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));

// 7. Write a function that joins multiple segments (0.5 Grade)

function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)

function resolveAbsolutePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolveAbsolutePath("./index.js"));

// 9. Write a function that joins two paths. (0.5 Grade)

function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// 10. Write a function that deletes a file asynchronously. (0.5 Grade)

const fs = require("node:fs/promises");

async function deleteFileAsync(filePath) {
  try {
    await fs.unlink(filePath);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  } catch (error) {
    console.error({ error });
  }
}

let filePath = path.resolve("./index.txt");
deleteFileAsync(filePath);

// 11. Write a function that creates a folder synchronously. (1 Grade)

const fsSync = require("node:fs");

function createFolderSync(folderPath) {
  try {
    fsSync.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
  } catch (error) {
    console.log({ error });
  }
}

let folderPath = path.resolve("./newFolder/subFolder");
createFolderSync(folderPath);

// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)

const EventEmitter = require("node:events");

const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome");
});

emitter.emit("start");

// 13. Emit a custom "login" event with a username parameter. (0.5 Grade)

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Abdulrahman");

// 14. Read a file synchronously and log its contents. (1 Grade)
// • Input Example:"./notes.txt"
// • Output Example: the file content => “This is a note.”

const fsSyncRead = require("node:fs");

function readFileSync(filePath) {
  try {
    const data = fsSyncRead.readFileSync(filePath, "utf-8");
    console.log("the file content =>", data);
  } catch (error) {
    console.log({ error });
  }
}

let Output = path.resolve("./notes.txt");
readFileSync(Output);

// 15. Write asynchronously to a file. (1 Grade)
// • Input: path:"./async.txt", content:"Async save"

const fsAsync = require("node:fs/promises");

async function writeFileAsync(filePath, content) {
  try {
    await fsAsync.writeFile(filePath, content, "utf-8");
    console.log("Done");
  } catch (error) {
    console.log({ error });
  }
}

let asyncFilePath = path.resolve("./async.txt");
writeFileAsync(asyncFilePath, "Async save");

// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

function isExists(dirPath) {
  return fsSync.existsSync(dirPath);
}
console.log(isExists("./notes.txt"));

// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

const os = require("node:os");

function getOSInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getOSInfo());
