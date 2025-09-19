const http = require('http');

hostname = "127.0.0.1";
port=5001
const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.write("welcome to server")
    res.end();
})
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});