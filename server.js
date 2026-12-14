import express from "express";
import { server as wisp } from "@mercuryworkshop/wisp-server-node";

const app = express();
app.use(express.static("dist"));

const srv = app.listen(process.env.PORT || 8080);
srv.on("upgrade", (req, socket, head) => {
  if (req.url.startsWith("/wisp/")) wisp.routeRequest(req, socket, head);
});
