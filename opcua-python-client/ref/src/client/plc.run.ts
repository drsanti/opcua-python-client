import { QNetLinksData, QdsNodeId } from '../common';
import { QNetLinksOpcClient } from './QNetLinksOpcClient';

class OpcDTScalar {
  public value: number = 0;
  public update(value: number) {
    this.value = value;
  }

  public toString() {
    return this.value.toFixed(2);
  }
}

class OpcDTArray {
  public values: number[] = [];
  public update(values: number[]) {
    this.values = values;
  }

  public toString() {
    return this.values.map((v) => v.toFixed(2));
  }
}

class OpcDTDatabase {
  public gates = new OpcDTScalar();
  public mode = new OpcDTScalar();
  public user = new OpcDTScalar();
}

class OpcDTFlapGate {
  public directions = new OpcDTArray();
  public highLows = new OpcDTArray();
  public lockUnlocks = new OpcDTArray();
}

class OpcDTReceive {
  public enterAutoDrop = new OpcDTScalar();
  public enterLockUnlock = new OpcDTScalar();
  public enterRemote = new OpcDTScalar();
  public enterGates = new OpcDTArray(); /** selected gate */
  public requestGates = new OpcDTArray(); /** required level */
}

class OpcDTSystemConfig {
  public maxs = new OpcDTArray();
  public mins = new OpcDTArray();
  public quantities = new OpcDTArray();
  public units = new OpcDTArray();
}

class OpcDTSystemStatus {
  public phase = new OpcDTScalar();
  public downStream = new OpcDTScalar();
  public upStream = new OpcDTScalar();
  public pu = new OpcDTScalar();
  public modes = new OpcDTArray(); /** should be changed to scalar */
  public motors = new OpcDTArray();
  public runnings = new OpcDTArray(); /** should be changed to scalar */
}

/** Sensing Parameters */
class OpcDataValue {
  private flowRates = new OpcDTArray();
  private gateLevels = new OpcDTArray();
  private rainfalls = new OpcDTArray();
  private velocities = new OpcDTArray();
  private waterLevels = new OpcDTArray();
  constructor() {}

  public updateFlowRates(values: number[]) {
    this.flowRates.update(values);
    console.log(`flow rates: ${this.flowRates.toString()}`);
  }

  public updateGateLevels(values: number[]) {
    this.gateLevels.update(values);
    console.log(`gate levels: ${this.gateLevels.toString()}`);
  }

  public updateRainfalls(values: number[]) {
    this.rainfalls.update(values);
    console.log(`rainfalls: ${this.rainfalls.toString()}`);
  }

  public updateVelocities(values: number[]) {
    this.velocities.update(values);
    console.log(`velocities: ${this.velocities.toString()}`);
  }

  public updateWaterLevels(values: number[]) {
    this.waterLevels.update(values);
    console.log(`water levels: ${this.waterLevels.toString()}`);
  }
}

const run = async () => {
  /** opc data */
  const data = new OpcDataValue();

  /** opc client */
  const client = new QNetLinksOpcClient();
  await client.start();

  //
  const prefix = `ns=4;s="Root"."Objects"."AcsgOPC"."KVK-PLC"."Value"`;

  await client.subscribe(`${prefix}."Flowrate"`, (dataValue: QNetLinksData) => {
    data.updateFlowRates(Array.from(dataValue.value.value));
  });

  await client.subscribe(`${prefix}."GateLevel"`, (dataValue: QNetLinksData) => {
    data.updateGateLevels(Array.from(dataValue.value.value));
  });

  await client.subscribe(`${prefix}."Rainfall"`, (dataValue: QNetLinksData) => {
    data.updateRainfalls(Array.from(dataValue.value.value));
  });

  await client.subscribe(`${prefix}."Velocity"`, (dataValue: QNetLinksData) => {
    data.updateVelocities(Array.from(dataValue.value.value));
  });

  await client.subscribe(`${prefix}."WaterLevel"`, (dataValue: QNetLinksData) => {
    data.updateWaterLevels(Array.from(dataValue.value.value));
  });

  let iValue = 0;
  const rxPrefix = `ns=4;s="Root"."Objects"."AcsgOPC"."KVK-PLC"."Recive"`;
  setInterval(() => {
    client.write(`${rxPrefix}."EnterAutoDrop"`, iValue);

    client.write(`${rxPrefix}."EnterRemote"`, iValue);

    client.write(`${rxPrefix}."EnterLockUnlock"`, iValue);

    client.writeIntArray(`${rxPrefix}."EnterGate"`, [iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue]);

    client.writeIntArray(
      `${rxPrefix}."RequestGate"`,
      [iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue, iValue].map((_) => Math.round(Math.random() * 999)),
    );

    iValue = iValue ? 0 : 1;
  }, 3000);

  // Write data to the nodeID
};

//**  npx ts-node-dev .\run.client.ts */
run();
