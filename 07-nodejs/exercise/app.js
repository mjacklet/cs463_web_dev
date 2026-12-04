/*Backend for form*/

const http = require("http");
const port = process.env.PORT || 5002;
const querystring = require("node:querystring");
const static = require("node-static");
const file = new static.Server("./");

const server = http.createServer((req, res) => {
  // console.log(characters);

  // main route
  if (req.method === "GET" && req.url === "/") {
    file.serveFile("/welcome.html", 200, {}, req, res);
  }
  // route for form
  else if (req.method === "GET" && req.url === "/form") {
    file.serveFile("/form.html", 200, {}, req, res);
    console.log("serving form");
  }
  // route for form submission
  else if (req.method === "POST" && req.url === "/formSubmit") {
    console.log("starting submission");
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const userdata = querystring.parse(body);
      console.log(userdata); // OH NO: prints '[Object: null prototype] {}'
      const { name, email } = userdata;

      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(`<p>Thank you for submitting your information:</p>`);
      res.write(`<p>Name: ${name}</p>`);
      res.write(`<p>Email: ${email}</p>`);

      console.log(`Form submitted: Name - ${name}, Email - ${email}`);

      res.end();
    });
  }
  // new route --> handle 404
  else {
    console.log(`${req.method} - ${req.url}`);
    res.writeHead(404, { "Content-Type": "text/html" });
    res.write("<h1>404: Page not found</h1>");
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
