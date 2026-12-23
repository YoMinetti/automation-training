import { test as base } from "@playwright/test";
import { createServer } from "node:http";
import { once } from "node:events";
import type { AddressInfo } from "node:net";

// Contrato didáctico. Cada prueba tiene su propio puerto y datos.
export const test = base.extend<{ endpoint: string }>({
  endpoint: async ({}, use) => {
    const tasks: { id: number; title: string }[] = [];
    const server = createServer(async (req, res) => {
      function send(status: number, data: unknown) {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
      }
      if (req.method === "GET" && req.url === "/tasks") return send(200, tasks);
      if (req.method === "POST" && req.url === "/tasks") {
        let body = "";
        req.setEncoding("utf8");
        for await (const chunk of req) body += chunk;
        let title: unknown;
        try {
          title = JSON.parse(body)?.title;
        } catch {
          return send(400, { error: "invalid_json" });
        }
        if (typeof title !== "string" || !title.trim())
          return send(422, { error: "title_required" });
        const task = { id: tasks.length + 1, title: title.trim() };
        tasks.push(task);
        return send(201, task);
      }
      const task = tasks.find(item => req.url === "/tasks/" + item.id);
      if (req.method === "GET" && task) return send(200, task);
      return send(404, { error: "not_found" });
    });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    try {
      const { port } = server.address() as AddressInfo;
      await use("http://127.0.0.1:" + port + "/tasks");
    } finally {
      server.close();
      server.closeAllConnections();
    }
  },
});
