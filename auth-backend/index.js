import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/auth.route.js";
import usersRouter from "./routes/users.route.js";
import http from "http";
import mongoDBConnection from "./db/mongoDBConnection.js";
import cors from "cors"
import cookieParser from "cookie-parser"

dotenv.config();
const port = process.env.PORT || 5000;

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
	credentials: true,
	origin: [`${process.env.BE_HOST}:3000`, `${process.env.BE_HOST}:3001`]
}));

//server class is associated and attached to the HTTP server
app.use("/auth", authRouter);
app.use("/users", usersRouter);

// Define a route
app.get("/", (req, res) => {
	res.send("Congratulations HHLD Folks!");
});

// Start the server
app.listen(port, () => {
	mongoDBConnection();
	console.log(`Server is listening at http://localhost:${port}`);
});