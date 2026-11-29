import http from "node:http";
import { add } from "./math.js";
import { readFileSync } from "node:fs";

const port = process.env.PORT || 8080;
const version = process.env.APP_VERSION || "dev";
const flags = process.env.APPCONFIG_ENDPOINT
  ? await (await import("./flags.js")).initFlags(process.env.APPCONFIG_ENDPOINT)
  : null;

const server = http.createServer(async (req, res) => {
  if (req.url === "/health") {
    res.writeHead(200);
    return res.end("ok");
  }
  if (req.url === "/api/version") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(
      JSON.stringify({ version, slot: process.env.SLOT_LABEL || "n/a" }),
    );
  }
  if (req.url === "/api/beta") {
    const on = flags ? await flags.isEnabled("Beta") : false;
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ beta: on }));
  }

  // deliberately vulnerable – lab only
  if (req.url.startsWith("/file?name=")) {
    const name = decodeURIComponent(req.url.split("=")[1]);
    return res.end(readFileSync(`./public/${name}`)); // path traversal
  }

  res.writeHead(200, { "content-type": "text/plain" });
  res.end(
    `Hello from az400-sample running on ${port} with ${version} (2+2=${add(2, 2)})\n`,
  );
});

server.listen(port, () => console.log(`listening on ${port}`));
