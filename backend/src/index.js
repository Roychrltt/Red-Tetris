import { createServer } from 'node:http';
import express from 'express';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:8080' },
});

app.get('/', (_req, res) => {
  res.send('Red Tetris backend is running');
});

io.on('connection', (socket) => {
  console.log('client connected:', socket.id);
});

// 0.0.0.0 so the port is reachable from outside the container
httpServer.listen(3000, '0.0.0.0', () => {
  console.log('backend listening on port 3000');
});
