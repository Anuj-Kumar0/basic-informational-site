const http = require("node:http");
const fs = require("node:fs");


const server = http.createServer((req, res) => {
    if(req.url === "/"){
   fs.readFile("index.html", (err, data) => {
    if(err){
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(err);
        return;
    }
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
   })
}
else if(req.url === "/about"){
    fs.readFile("about.html", (err, data) => {
        if(err){
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(err);
            return;
        }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
       })
}
else if(req.url === "/contact-me"){
    fs.readFile("contact-me.html", (err, data) => {
        if(err){
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(err);
            return;
        }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
       })
}
else if (req.url === "/styles.css") {
    fs.readFile("styles.css", (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("CSS file not found");
            return;
        }
        res.writeHead(200, { "Content-Type": "text/css" });
        res.end(data);
    });
}
else {
    fs.readFile("404.html", (err, data) => {
        if(err){
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(err);
            return;
        }
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(data);
       })
}
})

const { exec } = require("node:child_process");

server.listen(8080, () => {
    console.log("Server running on http://localhost:8080");
    exec("start http://localhost:8080");
});
