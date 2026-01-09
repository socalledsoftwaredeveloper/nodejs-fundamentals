const rnjEvent = require("./eventFunc");

const EventEmitter = require("events");
const eventEm = new EventEmitter();

eventEm.on("start", () => rnjEvent("event emitted"));

eventEm.emit("start");

// import { EventEmitter } from "node:events";

// class Downloader extends EventEmitter {
//   async download(url) {
//     this.emit("start", url);
//     let downloaded = 0;
//     const total = 100;

//     const interval = setInterval(() => {
//       downloaded += 10;
//       this.emit("progress", { downloaded, total });

//       if (downloaded >= total) {
//         clearInterval(interval);
//         this.emit("done", { url, total });
//       }
//     }, 2000);
//   }
// }

// const d = new Downloader();

// d.on("start", (url) => console.log("Starting:", url));
// d.on("progress", ({ downloaded, total }) => {
//   console.log(`Progress: ${downloaded}/${total}`);
// });
// d.once("done", ({ url }) => console.log("Completed:", url));

// d.download("https://example.com/file.zip");
