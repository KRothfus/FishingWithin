import express from "express";
import type { Express, Request, Response } from "express";
import { createServer, Server } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export class App {
  private app: Express;
  private server: Server;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);

    // This file is in: /dist/classes/appClass.js
    // We want to serve: /dist/
    const publicPath = path.join(__dirname, ".."); 
    this.app.use(express.static(publicPath));
  }

  public start(port: number) {
    // Serve app.html from the ROOT (one level above dist)
    const rootPath = path.join(__dirname, "../..");

    this.app.get("/", (req: Request, res: Response) => {
      res.sendFile(path.join(rootPath, "app.html"));
    });

    this.server.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  }

  public onLogin(callback: (u: string, p: string) => void) {
    this.app.post("/login", express.json(), (req: Request, res: Response) => {
      const { username, password } = req.body;
      if (username && password) {
        callback(username, password);
        res.status(200).send("OK");
      } else {
        res.status(400).send("Missing fields");
      }
    });
  }
}