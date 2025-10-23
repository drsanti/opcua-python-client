import { v4 } from 'uuid';
import { RawData, WebSocket } from 'ws';

export type ClientRequestAction = 'sub' | 'pub' | 'req' | 'unsub';

export interface ClientRequestMessage {
  action: ClientRequestAction;
  topic: string;
  content: string;
}

export class QNetWebSocketClientObject {
  public id: string;
  public socket: WebSocket;
  public topics: string[] = [];

  constructor(socket: WebSocket, id?: string) {
    this.socket = socket;
    this.id = id ?? v4().split('-')[0];
  }

  public subscribe = (topic: string) => {
    if (this.topics.indexOf(topic) < 0) {
      this.topics.push(topic);
    }
  };

  public publish = (topic: string, content: string, clients: QNetWebSocketClientObject[]) => {
    clients
      .filter((c) => c.topics.indexOf(topic) !== -1)
      .map((c) => {
        console.log(`Publish ${content} to ${c.id}`);
        c.socket.send(JSON.stringify({ sender: c.id, topic: topic, content: content }));
      });
  };

  public unsubscribe = (topic: string) => {
    this.topics = this.topics.filter((t) => t !== topic);
  };

  /**
   * static method called from the `onMessage` of the `QNetWebSocketServer`.
   */
  public static processClientRequest = (socket: WebSocket, message: RawData, clients: QNetWebSocketClientObject[]) => {
    try {
      const c = clients.find((c) => c.socket === socket) as QNetWebSocketClientObject;
      const json: ClientRequestMessage = JSON.parse(message.toString()) as ClientRequestMessage;
      const action = json.action;
      const topic = json.topic;
      const content = json.content;

      /// Subscribe
      if (action === 'sub') {
        c.subscribe(topic);
      }

      /// UnSubscribe
      if (action === 'unsub') {
        c.unsubscribe(topic);
      }

      /// Publish to all clients
      else if (action === 'pub') {
        c.publish(topic, content, clients);
      }

      /// Request
      else if (action === 'req') {
      }
      ///
    } catch {
      console.log(`reject ${message.toString()}`.yellow);
    }
  };
}
