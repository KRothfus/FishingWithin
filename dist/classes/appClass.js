import express from "express";
import { createServer } from "http";
import path from "path";
export class App {
    app;
    server;
    username;
    password;
    constructor() {
        this.app = express();
        this.server = createServer(this.app);
        this.app.use(express.static(path.join(import.meta.dirname, "./dist")));
    }
    start(port) {
        this.server.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
        this.app.get("/", (req, res) => {
            res.sendFile("app.html", { root: "/root/FishingWithin/" });
        });
    }
    getUsername(req) {
        console.log(req.body);
        return req.body.username;
    }
    getPassword(req) {
        console.log(req.body);
        return req.body.password;
    }
    onLogin(callback) {
        this.app.post("/login", express.json(), (req, res) => {
            this.username = this.getUsername(req);
            this.password = this.getPassword(req);
            if (this.username && this.password) {
                callback(this.username, this.password);
                res.status(200).send("Login successful");
            }
            else {
                res.status(400).send("Missing username or password");
            }
        });
    }
}
//# sourceMappingURL=appClass.js.map