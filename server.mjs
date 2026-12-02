import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { defects, classify } from "./data.mjs";

const PORT = Number(process.env.PORT || 8080);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/healthz") return res.end("ok");
  if (url.pathname === "/api/defects") {
    res.setHeader("content-type", "application/json; charset=utf-8");
    return res.end(JSON.stringify(defects.map((d) => ({ ...d, category: classify(d) }))));
  }
  const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  try {
    const body = await readFile(join("public", file.replace(/\.\./g, "")));
    res.setHeader("content-type", types[extname(file)] || "application/octet-stream");
    res.end(body);
  } catch {
    res.statusCode = 404;
    res.end("not found");
  }
}).listen(PORT, "0.0.0.0", () => console.log(`quality-defects listening on :${PORT}`));
