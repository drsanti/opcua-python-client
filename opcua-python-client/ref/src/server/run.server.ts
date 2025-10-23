import { DateTime, DateWithPicoseconds } from 'node-opcua';
import { QNetOpcServer } from './QNetLinksOpcServer';
import { QNetBoolean, QNetDouble, QNetFloat, QNetInt16 } from './types/QNetDataTypes';

/** Run the API */
import '../api/api.run';

/** Run the Server */
new QNetOpcServer().start().then((opc: QNetOpcServer) => {
  const QNet = opc.addObject(`QNet`);

  const randomFloatArray = (): QNetDouble[] => {
    const arr: number[] = [];
    for (let i = 0; i < 5; i++) {
      arr.push(Math.random());
    }
    return arr;
  };

  const randomBooleanArray = (): QNetBoolean[] => {
    const arr: QNetBoolean[] = randomFloatArray().map((v) => v > 0.5);
    return arr;
  };

  const randomIntegerArray = (): QNetInt16[] => {
    const arr: QNetInt16[] = randomFloatArray().map((v) => Math.floor(v * 100));
    return arr;
  };

  const getDataTime = (): DateTime => {
    const date = new Date() as DateWithPicoseconds;
    const picoseconds = process.hrtime.bigint() % BigInt(1000000000000000); // Getting a value less than a trillion
    date.picoseconds = Number(picoseconds); // Convert BigInt to number
    return date;
  };

  let booleanArray: QNetBoolean[] = randomBooleanArray();
  opc.array.addBooleanArray({
    variableId: `Qdv.BooleanVector`,
    parentObject: QNet,
    getValue: (): QNetBoolean[] => (booleanArray = randomBooleanArray()),
    setValue: (v: QNetBoolean[]) => (booleanArray = v),
  });

  let integerArray: QNetInt16[] = randomIntegerArray();
  opc.array.addInt16Array({
    variableId: `Qdv.IntegerVector`,
    parentObject: QNet,
    getValue: (): QNetInt16[] => (integerArray = randomIntegerArray()),
    setValue: (v: QNetInt16[]) => (integerArray = v),
  });

  let floatArray: QNetFloat[] = randomFloatArray();
  opc.array.addFloatArray({
    variableId: `Qdv.FloatVector`,
    parentObject: QNet,
    getValue: (): QNetFloat[] => (floatArray = randomFloatArray()),
    setValue: (v: QNetFloat[]) => (floatArray = v),
  });

  let dateTime: DateTime = getDataTime();
  opc.scalar.addDateTime({
    variableId: `Qds.DateTime`,
    parentObject: QNet,
    getValue: () => (dateTime = getDataTime()),
    setValue: (v: DateTime) => (dateTime = v),
  });
});
