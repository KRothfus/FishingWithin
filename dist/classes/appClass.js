import express from "express";
import { createServer, Server } from "http";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export class App {
    app;
    server;
    constructor() {
        this.app = express();
        this.server = createServer(this.app);
        // This file is in: /dist/classes/appClass.js
        // We want to serve: /dist/
        const publicPath = path.join(__dirname, "..");
        this.app.use(express.static(publicPath));
    }
    start(port) {
        // Serve app.html from the ROOT (one level above dist)
        const rootPath = path.join(__dirname, "../..");
        this.app.get("/", (req, res) => {
            res.sendFile(path.join(rootPath, "app.html"));
        });
        this.server.listen(port, () => {
            console.log(`Server running at http://localhost:${port}`);
        });
    }
    onLogin(callback) {
        this.app.post("/login", express.json(), (req, res) => {
            const { username, password } = req.body;
            if (username && password) {
                callback(username, password);
                res.status(200).send("OK");
            }
            else {
                res.status(400).send("Missing fields");
            }
        });
    }
}
//# sourceMappingURL=appClass.js.map