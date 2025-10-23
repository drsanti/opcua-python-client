import express from 'express';
import cors from 'cors';
import path from 'path';
import colors from 'colors';
import { Server } from 'http';
import { RawData } from 'ws';
import { QNetWebSocketServer } from './QNetWebSocketServer';
colors.enable();

/** Express */
const app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(cors());
app.use(express.json());

/** HTTP Server */
const server: Server = app.listen(9990, () => {
  console.log(`\n`);
  console.log(`QNetLinks.opc.api server is running`.green);
  console.log(`  - http://127.0.0.1:9990`.blue);
  console.log(`  - http://localhost:9990`.blue);
  console.log(`\n`);
  /** WebSocket */
  QNetWebSocketServer.createInstance(server)
    .start()
    .addListener((message: RawData) => {
      console.log(`${message}`.yellow);
    });
});
