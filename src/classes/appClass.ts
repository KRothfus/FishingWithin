import express from "express";
import type { Express } from "express";
import { createServer } from "http";

export class App {
  private app: Express;
  private server: ReturnType<typeof createServer>;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
  }

  public start(port: number) {
    this.server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
    this.app.get("/", (req, res) => {
      res.sendFile("app.html", { root: "/root/FishingWithin/" });
    });
  }

  
}
