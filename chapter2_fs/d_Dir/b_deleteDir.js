const fs = require("fs");

if (!fs.existsSync("./delDir")) {
  fs.mkdir("./delDir", (err) => {
    if (err) throw err;
    console.log("delDir folder created");
  });
}
setTimeout(() => {
  fs.rmdir("./delDir", (err) => {
    if (err) throw err;
    console.log("Deleted the directory");
  });
}, 3000); // to visualize the folder creation and deletion

// exit on uncaught exception errors
process.on("uncaughtException", (err) => {
  console.log(`There was an uncaught exception : ${err}`);
  process.exit(1);
});
