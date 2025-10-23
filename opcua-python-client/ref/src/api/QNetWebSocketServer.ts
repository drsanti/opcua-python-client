import { WebSocketServer, WebSocket, RawData } from 'ws';
import { IncomingMessage, Server } from 'http';
import { QNetWebSocketSimulator } from './QNetWebSocketSimulation';
import { QNetWebSocketClientObject } from './QNetWebSocketClientObject';
import { parse } from 'url';
import colors from 'colors';
colors.enable();

type QNetWebSocketListener = (message: RawData) => void;

export class QNetWebSocketServer {
  /** Listeners array */
  private listeners: QNetWebSocketListener[] = [];

  /** Add listener */
  public addListener = (listener: QNetWebSocketListener) => {
    if (this.listeners.indexOf(listener) < 0) {
      this.listeners.push(listener);
    }
    return this;
  };

  /** Remove listener */
  public removeListener = (listener: QNetWebSocketListener) => {
    this.listeners = this.listeners.filter((l) => l !== listener);
    return this;
  };

  /** Send message to all listeners */
  private sendMessageToListeners = (message: RawData) => {
    this.listeners.map((listener) => listener(message));
  };

  /** WebSocket Server */
  private webSocketServer!: WebSocketServer;

  /** HTTP Server */
  private httpServer!: Server;

  /** clients array */
  public clients: QNetWebSocketClientObject[] = [];

  /** Process Client Message */
  private simulator!: QNetWebSocketSimulator;

  /** class instances array */
  private static instance: QNetWebSocketServer;

  /** Constructor */
  private constructor(server: Server) {
    this.httpServer = server;
    //this.createInstance();
  }

  /** Create and instance */
  public static createInstance = (server: Server) => {
    if (!this.instance) {
      this.instance = new QNetWebSocketServer(server);
    } else {
      console.log(`QNetWebSocketServer: The instance was created. The existing instance is returned.`.yellow);
    }
    return this.instance;
  };

  /** Returns instances */
  public static getInstance = () => {
    if (!this.instance) {
      console.log(`QNetWebSocketServer: No instance was created. Use the createInstance() to create one.`.red);
    }
    return this.instance;
  };

  /** Start */
  public start = () => {
    /** Create websocket server */
    this.webSocketServer = new WebSocketServer({ server: this.httpServer });

    /** on connection */
    this.webSocketServer.on('connection', (socket: WebSocket, req: IncomingMessage) => {
      if (this.authorization(socket, req)) {
        this.clientConnectionHandler(socket);
      }
    });

    /** Create and run the simulator */
    this.simulator = new QNetWebSocketSimulator(this);

    return this;
  };

  private authorization = (socket: WebSocket, req: IncomingMessage) => {
    const TOKEN = `/user/pass/`;
    const { pathname } = parse(req.url || '', true);
    if (pathname !== TOKEN) {
      socket.close(1008, 'Unauthorized - Username and/or Password incorrect');
      console.log(`Connection rejected`.red);
      return false;
    }
    console.log(`Accept the connection`.green);
    return true;
  };

  /** Register a client */
  private registerClient = (socket: WebSocket) => {
    const client = new QNetWebSocketClientObject(socket);
    this.clients.push(client);
    console.log(`${client.id} registered (${this.clients.length})`.blue);
  };

  /** Unregister a client */
  private unregisterClient = (socket: WebSocket) => {
    const c = this.clients.filter((c) => c.socket === socket);
    if (c.length > 0) {
      this.clients = this.clients.filter((c) => c.socket !== socket);
      console.log(`${c[0].id} unregistered (${this.clients.length})`.yellow);
    }
  };

  /** Handling client connection */
  private clientConnectionHandler = (socket: WebSocket) => {
    this.registerClient(socket);

    socket.on('message', (message: RawData) => {
      this.sendMessageToListeners(message);
      this.processClientMessage(socket, message);
    });

    socket.on('open', () => console.log(`on open`.yellow));
    socket.on('ping', () => console.log(`on ping`.yellow));
    socket.on('pong', () => console.log(`on pong`.yellow));
    socket.on('error', () => console.log(`on error`.yellow));

    socket.on('close', () => {
      this.unregisterClient(socket);
      console.log('Client disconnected');
    });
  };

  private processClientMessage = (socket: WebSocket, message: RawData) => {
    QNetWebSocketClientObject.processClientRequest(socket, message, this.clients);

    ///
    this.simulator.exec(socket, message);
  };
}
