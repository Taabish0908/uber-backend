import dotenv from "dotenv";
import validateEnv from "./utils/validateEnv.js";
dotenv.config();
validateEnv();

import { app } from "./app.js";
import http from "http";
import connectToMongoDB from "./config/database.js";
// import initialiseSocket from "./config/socket.js";
import { Server } from "socket.io";
// import { DEVELOPMENT } from "./constants/constants.js";

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});
// const environment =  process.env.NODE_ENV === DEVELOPMENT
//     ? "Dev environment"
//     : "Production environment";
const initializeServices = async () => {
  const { PORT } = process.env;
  try {
    await connectToMongoDB();
    // initialiseSocket(io)
    console.log(`Connected to MongoDB in development mode`);

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize services:", error);
    process.exit(1);
  }
};

initializeServices();
export { io };
