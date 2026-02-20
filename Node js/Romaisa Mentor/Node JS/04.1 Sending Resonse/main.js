
//In the case below whatever req user makes it only goes to the my first page

// const http = require('http');

// const server = http.createServer((req, res) =>{
//     console.log(req.url,req.method, req.headers);
//     res.setHeader('Context-Type','text/html');
//     res.write('<html>')
//     res.write('<head><title>My First Page</title></head>')
//     res.write('<body><h1>Tayyaba Rani</h1></body>')
//     res.write('</html')
//     res.end();

// })
// const port = 3001;
// server.listen(port, () =>{
//     console.log(`server is running on port ${port}`);
// })


//Choice of requests
const http = require('http');
const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers);
    if (req.url === '/') {
        res.setHeader('Context-Type', 'text/html');
        res.write('<html>')
        res.write('<head><title>My First Page</title></head>')
        res.write('<body><h1>Tayyaba Rani</h1></body>')
        res.write('</html')
        res.end();
    }
    else if (req.url === '/about') {
        res.setHeader('Context-Type', 'text/html');
        res.write('<html>')
        res.write('<head><title>My About Page</title></head>')
        res.write('<body><h1>About Page</h1></body>')
        res.write('</html')
        res.end();
    }
    else {
        res.setHeader('Context-Type', 'text/html');
        res.write('<html>')
        res.write('<head><title>My  Page</title></head>')
        res.write('<body><h1>Helloo</h1></body>')
        res.write('</html')
        res.end();
    }
})

const port = 3001;
server.listen(port, () => {
    console.log(`server is running on port ${port}`);
})


