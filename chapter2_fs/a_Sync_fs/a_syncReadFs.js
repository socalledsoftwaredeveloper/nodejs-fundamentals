// import fs module
const fs = require("fs");
const path = require("path");
const fileContent = fs.readFileSync(
  path.join(__dirname, "./message.txt"),
  "utf-8"
);
console.log(fileContent);

const contentToWrite = "Max and Karupu was there";

console.log(fileContent);

fs.writeFileSync(path.join(__dirname, "./message.txt"), contentToWrite);

// or
console.log(fs.readFileSync(path.join(__dirname, "./message.txt"), "utf-8"));

// exit on uncaught exception errors
process.on("uncaughtException", (err) => {
  console.log(`Something went wrong, error: ${err}`);
  process.exit(1);
});

/*
fs.readFileSync(...) reads the file once and stores the result in the variable fileContent.

That variable is just a string snapshot of the file at the time you read it.

When you later call fs.writeFileSync(...), the file on disk is updated, but your variable fileContent is not magically updated. It still holds the old string.

That’s why console.log(fileContent) prints the old data.

When you call fs.readFileSync(...) again, you’re re-reading the file from disk, so you see the updated content.
*/
