import express from "express";
import { createServer } from "http";
export class App {
    app;
    server;
    constructor() {
        this.app = express();
        this.server = createServer(this.app);
    }
    start(port) {
        this.server.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
        this.app.get("/", (req, res) => {
            res.sendFile("app.html", { root: "/root/FishingWithin/" });
        });
    }
}
//# sourceMappingURL=appClass.js.map