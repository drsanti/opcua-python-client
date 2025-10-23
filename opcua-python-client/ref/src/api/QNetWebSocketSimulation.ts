import { RawData, WebSocket } from 'ws';
import { QNetWebSocketServer } from './QNetWebSocketServer';

export interface QNetSystemParams {
  clientId: string;
  systemTime: string;
  highResolutionTime: number;
  counter: number;
}

export abstract class QNetSimulationData<T> {
  protected modes: boolean[] = [true, false, false, false, false];
  protected abstract values: T[];

  public readValue = () => this.values;
  public writeValue = (data: T[]) => (this.values = data);
  public getValue = (index: number) => this.values[index];
  public setValue = (index: number, value: T) => (this.values[index] = value);

  public readMode = () => this.modes;
  public writeMode = (data: boolean[]) => (this.modes = data);
  public getMode = (index: number) => this.modes[index];
  public setMode = (index: number, value: boolean) => (this.modes[index] = value);

  protected abstract initialize(): void;
  public abstract simulate(): void;
}

export class QNetBooleanData extends QNetSimulationData<boolean> {
  protected values: boolean[] = [];

  constructor() {
    super();
    this.initialize();
  }

  protected initialize(): void {
    this.values = [];
    for (let i = 0; i < 5; i++) this.values.push(false);
  }

  public simulate(): void {
    this.values = this.values.map((v, i) => (this.modes[i] ? Math.random() >= 0.5 : v));
  }
}

export class QNetIntegerData extends QNetSimulationData<number> {
  protected values: number[] = [];

  constructor() {
    super();
    this.initialize();
  }

  protected initialize(): void {
    this.values = [];
    for (let i = 0; i < 5; i++) this.values.push(0);
  }

  public simulate(): void {
    this.values = this.values.map((v, i) => (this.modes[i] ? Math.floor(Math.random() * 1000) : v));
  }
}

export class QNetFloatData extends QNetSimulationData<number> {
  protected values: number[] = [];

  constructor() {
    super();
    this.initialize();
  }

  protected initialize(): void {
    this.values = [];
    for (let i = 0; i < 5; i++) this.values.push(0.0);
  }

  public simulate(): void {
    this.values = this.values.map((v, i) => (this.modes[i] ? Math.random() * 1 : v));
  }
}

export type QNetSimulationTarget = 'booleanData' | 'integerData' | 'floatData' | 'booleanSim' | 'integerSim' | 'floatSim';
export type QNetSimulationAction = 'set' | 'get' | 'read' | 'write';
export type QNetSimulationDataType = boolean | number | boolean[] | number[];
export interface QNetSimulatorCommand {
  target: QNetSimulationTarget;
  action: QNetSimulationAction;
  index: number;
  value: QNetSimulationDataType;
}

export class QNetWebSocketSimulator {
  public booleanData = new QNetBooleanData();
  public integerData = new QNetIntegerData();
  public floatData = new QNetFloatData();
  public dateTime = new Date().toLocaleString();
  public highResolutionTme = performance.now();
  public counter = 0;
  constructor(private server: QNetWebSocketServer) {
    setInterval(() => {
      this.booleanData.simulate();
      this.integerData.simulate();
      this.floatData.simulate();
      this.dateTime = new Date().toLocaleString();
      this.highResolutionTme = performance.now();
      this.counter++;

      //

      this.server.clients.forEach((c) =>
        c.socket.send(
          JSON.stringify({
            clientId: c.id,
            systemTime: this.dateTime,
            highResolutionTime: this.highResolutionTme,
            counter: this.counter,
          }),
        ),
      );
      ///
    }, 1000);
  }

  /**
   * commands:
   *  target action index value
   *
   */

  public exec = (socket: WebSocket, message: RawData): any => {
    /** Parse the message */
    let cmd: QNetSimulatorCommand;
    try {
      cmd = JSON.parse(message.toString());
    } catch {
      console.log(`QNetWebSocketSimulator.exec: The message is not the QNetSimulatorCommand format`);
      return;
    }

    /** Boolean Data */
    if (cmd.target == 'booleanData') {
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.booleanData.getValue(cmd.index) };
      }
      //
      else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.booleanData.readValue() };
      }
      //
      else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.booleanData.setValue(cmd.index, cmd.value as boolean) };
      }
      //
      else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.booleanData.writeValue(cmd.value as boolean[]) };
      }
    } else if (cmd.target == 'integerData') {
      /**Integer Data */
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.integerData.getValue(cmd.index) };
      }
      //
      else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.integerData.readValue() };
      }
      //
      else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.integerData.setValue(cmd.index, cmd.value as number) };
      }
      //
      else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.integerData.writeValue(cmd.value as number[]) };
      }
    } else if (cmd.target == 'floatData') {
      /** Float Data */
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.floatData.getValue(cmd.index) };
      }
      //
      else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.floatData.readValue() };
      }
      //
      else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.floatData.setValue(cmd.index, cmd.value as number) };
      }
      //
      else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.floatData.writeValue(cmd.value as number[]) };
      }
    }
    ////////////////////////////////////////////////////////////////////////
    /// Simulation
    ////////////////////////////////////////////////////////////////////////
    else if (cmd.target == 'booleanSim') {
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.booleanData.getMode(cmd.index) };
      } else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.booleanData.readMode() };
      } else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.booleanData.setMode(cmd.index, cmd.value as boolean) };
      } else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.booleanData.writeMode(cmd.value as boolean[]) };
      }
    }
    ////
    else if (cmd.target == 'floatSim') {
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.floatData.getMode(cmd.index) };
      } else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.floatData.readMode() };
      } else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.floatData.setMode(cmd.index, cmd.value as boolean) };
      } else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.floatData.writeMode(cmd.value as boolean[]) };
      }
    }
    ///
    else if (cmd.target == 'integerSim') {
      if (cmd.action == 'get') {
        cmd = { ...cmd, value: this.integerData.getMode(cmd.index) };
      } else if (cmd.action == 'read') {
        cmd = { ...cmd, value: this.integerData.readMode() };
      } else if (cmd.action == 'set') {
        cmd = { ...cmd, value: this.integerData.setMode(cmd.index, cmd.value as boolean) };
      } else if (cmd.action == 'write') {
        cmd = { ...cmd, value: this.integerData.writeMode(cmd.value as boolean[]) };
      }
    }
    ///
    ///
    else {
      console.log(`QNetWebSocketSimulator.exec command rejected`.grey);
      return;
    }

    ///
    socket.send(JSON.stringify({ result: { source: cmd.target, value: cmd.value }, request: cmd, timestamp: this.dateTime }));
  };
}
