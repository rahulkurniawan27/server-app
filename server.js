const http = require('http'); // Modul untuk membuat server
const fs = require('fs'); // Modul untuk membaca file

//const hostname = '127.0.0.1'; // Alamat lokal komputer Anda
const port = process.env.PORT || 3000; // Port yang akan digunakan
// ...
server.listen(port, hostname, () => {
  /* ... */
});

const server = http.createServer((req, res) => {
  // Hanya melayani permintaan untuk root URL '/'
  if (req.url === '/') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    // Baca dan kirimkan file index.html
    fs.readFile('index.html', (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end('<h1>500 Internal Server Error</h1>');
        return;
      }
      res.end(data);
    });
  } else {
    // Memberikan respons 404 untuk URL lainnya
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain');
    res.end('404 Not Found');
  }
});

//server.listen(port, hostname, () => {
//console.log(`Server Node.js berjalan di http://${hostname}:${port}/`);
//console.log(`Siap diakses sebagai http://www.05227141.com:3000/`);
//});
