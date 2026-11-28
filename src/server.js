import http from "node:http";
import { add } from "./math.js";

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
  res.writeHead(200, { "content-type": "text/plain" });
  res.end(
    `Hello from az400-sample running on ${port} with ${version} (2+2=${add(2, 2)})\n`,
  );
});

server.listen(port, () => console.log(`listening on ${port}`));
