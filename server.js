const http = require("http");

const TARGET = "http://139.59.238.244";

const server = http.createServer(async (req, res) => {
  try {
    const target = TARGET + req.url;

    const response = await fetch(target, {
      method: req.method,
      headers: {
        "content-type": req.headers["content-type"] || ""
      }
    });

    res.statusCode = response.status;

    response.headers.forEach((value, key) => {
      if (
        key.toLowerCase() !== "content-encoding" &&
        key.toLowerCase() !== "content-length"
      ) {
        res.setHeader(key, value);
      }
    });

    const body = Buffer.from(await response.arrayBuffer());
    res.end(body);
  } catch (error) {
    res.statusCode = 502;
    res.end("Bad Gateway");
  }
});

const PORT = process.env.PORT || 10000;

server.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`);
});
