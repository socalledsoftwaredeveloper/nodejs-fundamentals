const fs = require("fs");

fs.mkdir("newDir", (err) => {
  if (err) throw err; // this will also report the error if the folder already exist
  console.log("folder created");
});

if (!fs.existsSync("./max")) {
  fs.mkdir("max", (err) => {
    if (err) throw err;
    console.log("folder created");
  });
} else {
  console.log("folder already created!"); // this will log since the folder already exist
}

// exit on uncaught exception errors
process.on("uncaughtException", (err) => {
  console.log(`There was an uncaught exception : ${err}`);
  process.exit(1);
});
