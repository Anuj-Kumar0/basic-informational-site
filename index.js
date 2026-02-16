const express = require("express");
const path = require("path");

const server = express();

server.use(express.static(path.join(__dirname)));

server.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
  });
  
  server.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "about.html"));
  });
  
  server.get("/contact-me", (req, res) => {
    res.sendFile(path.join(__dirname, "contact-me.html"));
  });

  server.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "404.html"));
  });



const PORT = 3000;
server.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`Converted Basic Informational site from node.js to express.js - listening on port ${PORT}!`);
});


// const server = http.createServer((req, res) => {
//     if(req.url === "/"){
//    fs.readFile("index.html", (err, data) => {
//     if(err){
//         res.writeHead(404, { "Content-Type": "text/html" });
//         res.end(err);
//         return;
//     }
//         res.writeHead(200, { "Content-Type": "text/html" });
//         res.end(data);
//    })
// }
// else if(req.url === "/about"){
//     fs.readFile("about.html", (err, data) => {
//         if(err){
//             res.writeHead(404, { "Content-Type": "text/html" });
//             res.end(err);
//             return;
//         }
//             res.writeHead(200, { "Content-Type": "text/html" });
//             res.end(data);
//        })
// }
// else if(req.url === "/contact-me"){
//     fs.readFile("contact-me.html", (err, data) => {
//         if(err){
//             res.writeHead(404, { "Content-Type": "text/html" });
//             res.end(err);
//             return;
//         }
//             res.writeHead(200, { "Content-Type": "text/html" });
//             res.end(data);
//        })
// }
// else if (req.url === "/styles") {
//     fs.readFile("styles.css", (err, data) => {
//         if (err) {
//             res.writeHead(404, { "Content-Type": "text/plain" });
//             res.end("CSS file not found");
//             return;
//         }
//         res.writeHead(200, { "Content-Type": "text/css" });
//         res.end(data);
//     });
// }
// else {
//     fs.readFile("404.html", (err, data) => {
//         if(err){
//             res.writeHead(404, { "Content-Type": "text/html" });
//             res.end(err);
//             return;
//         }
//             res.writeHead(404, { "Content-Type": "text/html" });
//             res.end(data);
//        })
// }
// })

// const { exec } = require("node:child_process");

// server.listen(8080, () => {
//     console.log("Server running on http://localhost:8080");
//     exec("start http://localhost:8080");
// });
