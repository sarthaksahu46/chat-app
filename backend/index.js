import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import express from "express"
import dotenv from "dotenv"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"
import msgsRouter from "./routes/msgs.route.js"
import mongoDBConnection from "./db/mongoDBConnection.js";
import { addMsgToConversation } from "./controllers/msgs.controller.js";
import { subscribe, publish } from "./redis/msgsPubSub.js";

dotenv.config();
const port = process.env.PORT || 5000;

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		allowedHeaders: ["*"],
		origin: "*"
	}
});
//server class is associated and attached to the HTTP server
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}));

const userSocketMap = {};

io.on('connection', (socket) => {
	console.log("Client connected");
	const username = socket.handshake.query.username;
	console.log('Username is: ', username);
	userSocketMap[username] = socket;

	const channelName = `chat_${username}`;
	subscribe(channelName, (msg) => {
		console.log('Received message: ', msg);
		socket.emit('chat msg', JSON.parse(msg));
	});

	socket.on('chat msg', (msg) => {
		console.log(msg.sender);
		console.log(msg.receiver);
		console.log(msg.text);
		console.log(msg);
		const receiverSocket = userSocketMap[msg.receiver];
		//console.log('receiver sock:', receiverSocket);
		if (receiverSocket) {
			//both sender and receiver are connected to the same backend
			receiverSocket.emit('chat msg', msg);
		} else {
			//sender and receiver on diff backend, so pubsub used.
			const channelName = `chat_${msg.receiver}`
			publish(channelName, JSON.stringify(msg));
		}

		addMsgToConversation([msg.sender, msg.receiver], {
			text: msg.text,
			sender: msg.sender,
			receiver: msg.receiver
		})
	});

	/*socket.on('chat msg', (msg) => {
	  console.log(msg.sender);
	  console.log(msg.receiver);
	  console.log(msg.text);
	  
	  socket.broadcast.emit('chat msg', msg);
	  //console.log('Received msg ' + msg);
	});*/
})

app.use('/msgs', msgsRouter);

// Define a route
app.get('/', (req, res) => {
	res.send('Congratulations HHLD Folks!');
});

// Start the server
server.listen(port, () => {
	mongoDBConnection();
	console.log(`Server is listening at http://localhost:${port}`);
});