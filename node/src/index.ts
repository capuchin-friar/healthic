import { createServer } from "node:http";

const port = Number(process.env.PORT) || 4000;

createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, url: req.url }));
}).listen(port, () => {
  console.log(`server listening on ${port}`);
});