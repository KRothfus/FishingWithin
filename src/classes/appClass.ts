import express from "express";
import type { Express } from "express";
import { createServer } from "http";
import path from "path";
export class App {
  private app: Express;
  private server: ReturnType<typeof createServer>;
  private username: string | undefined;
  private password: string | undefined;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.app.use(express.static(path.join(import.meta.dirname, "./dist")));
  }

  public start(port: number) {
    this.server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
    this.app.get("/", (req, res) => {
      res.sendFile("app.html", { root: "/root/FishingWithin/" });
    });
  }

  private getUsername(req: express.Request): string | undefined {
    console.log(req.body);
    return req.body.username;
  }
  private getPassword(req: express.Request): string | undefined {
    console.log(req.body);
    return req.body.password;
  }

  public onLogin(callback: (username: string, password: string) => void) {
    this.app.post("/login", express.json(), (req, res) => {
      this.username = this.getUsername(req);
      this.password = this.getPassword(req);
      if (this.username && this.password) {
        callback(this.username, this.password);
        res.status(200).send("Login successful");
      } else {
        res.status(400).send("Missing username or password");
      }
    });
  }
}
