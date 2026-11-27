import env from "./config/env.js";
import createApp from "./app.js";
import { Server } from "socket.io";
import http from "http";
import logger from "./config/logger.js";
import connectDB from "./database/mongodb.js";
import initSocket from "./socket/socket.js";

const app = createApp();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
        methods: ["GET", "POST"],
        credentials: true,
    },
});
initSocket(io);

const startServer = async () => {
    await connectDB().then(() => {
          httpServer.listen(env.PORT, () => {
        logger.info({ port: env.PORT }, "Server listening");
    });
    }).catch((error) => {
    logger.error({ err: error }, "Server startup failed");
    process.exitCode = 1;
});

  
};

startServer();
        