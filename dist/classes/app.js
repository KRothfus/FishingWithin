import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
export class App {
    app;
    server;
    io;
    constructor() {
        this.app = express();
        this.server = createServer(this.app);
        this.io = new Server(this.server, {
            cors: {
                origin: "*",
            },
        });
    }
    start(port) {
        this.server.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    }
}
//# sourceMappingURL=app.js.map