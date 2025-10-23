import express from 'express';
import { Server } from 'http';
import cors from 'cors';
import colors from 'colors';
import { QNetLinksOpcClient } from '../client/QNetLinksOpcClient';
import { QNetLinksData, QdsNodeId, QdvNodeId } from '../common';
import { QNetWebSocketServer } from './QNetWebSocketServer';
import path from 'path';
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
  QNetWebSocketServer.createInstance(server).start(); // new QNetWebSocketServer(server).start();
  startOPC();
});

// app.use(function (req, res, next) {
//   res.header('Access-Control-Allow-Origin', '*');
//   res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
//   next();
// });

// app.get('/', (req, res) => {
//   res.status(200).json({ message: 'API' });
// });

const startOPC = () => {
  const client = new QNetLinksOpcClient();
  client.start((client: QNetLinksOpcClient) => {
    client.subscribe(QdsNodeId.QdsDateTime, (dataValue: QNetLinksData) => {
      OpcDataStore.updateDateTimeInfo(dataValue);
      // console.log(dataValue.value.value.toString().cyan);
    });
    client.subscribe(QdvNodeId.QdvBooleanVector, (dataValue: QNetLinksData) => {
      OpcDataStore.updateBooleanVector(dataValue);
      // console.log(dataValue.value.value.toString().green);
    });
    client.subscribe(QdvNodeId.QdvIntegerVector, (dataValue: QNetLinksData) => {
      OpcDataStore.updateIntegerVector(dataValue);
      // console.log(dataValue.value.value.toString().blue);
    });
    client.subscribe(QdvNodeId.QdvFloatVector, (dataValue: QNetLinksData) => {
      OpcDataStore.updateFloatVector(dataValue);
      // console.log(dataValue.value.value.toString().yellow);
    });
  });
};

class OpcDataStore {
  static dateTimeInfo: QNetLinksData;
  static booleanVector: QNetLinksData;
  static integerVector: QNetLinksData;
  static floatVector: QNetLinksData;

  static updateDateTimeInfo = (dateTimeInfo: QNetLinksData) => {
    OpcDataStore.dateTimeInfo = dateTimeInfo;
    // console.log(OpcDataStore.dateTimeInfo.toString().cyan);
  };

  static updateBooleanVector = (data: QNetLinksData) => {
    OpcDataStore.booleanVector = data;
  };

  static updateIntegerVector = (data: QNetLinksData) => {
    OpcDataStore.integerVector = data;
  };

  static updateFloatVector = (data: QNetLinksData) => {
    OpcDataStore.floatVector = data;
  };
}

const api = `/opc/api/v1`;
const service = `QNetLinks.opcua.api`;

app.get(`${api}/system/datetime`, (req, res) => {
  res.status(200).json({ dateTime: OpcDataStore.dateTimeInfo, service });
});

app.get(`${api}/vector/boolean`, (req, res) => {
  res.status(200).json({ booleanVector: OpcDataStore.booleanVector, service });
});
app.get(`${api}/vector/integer`, (req, res) => {
  res.status(200).json({ integerVector: OpcDataStore.integerVector, service });
});
app.get(`${api}/vector/float`, (req, res) => {
  res.status(200).json({ floatVector: OpcDataStore.floatVector, service });
});

app.get(`${api}/system/datetime/data`, (req, res) => {
  res.status(200).json({ dateTime: OpcDataStore.dateTimeInfo.value, service });
});

app.get(`${api}/vector/boolean/data`, (req, res) => {
  res.status(200).json({ booleanVector: OpcDataStore.booleanVector.value, service });
});
app.get(`${api}/vector/integer/data`, (req, res) => {
  res.status(200).json({ integerVector: OpcDataStore.integerVector.value, service });
});
app.get(`${api}/vector/float/data`, (req, res) => {
  res.status(200).json({ floatVector: OpcDataStore.floatVector.value, service });
});

app.get(`${api}/system/datetime/data/value`, (req, res) => {
  res.status(200).json({ dateTime: OpcDataStore.dateTimeInfo.value.value, service });
});
app.get(`${api}/system/datetime/data/value/zone`, (req, res) => {
  res.status(200).json({ dateTime: OpcDataStore.dateTimeInfo.value.value.toString(), service });
});
app.get(`${api}/system/datetime/data/value/local`, (req, res) => {
  const options = {
    timeZone: 'Asia/Bangkok', // GMT+7
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };
  res.status(200).json({ dateTime: OpcDataStore.dateTimeInfo.value.value.toLocaleString('en-US', options), service });
});

app.get(`${api}/vector/boolean/data/value`, (req, res) => {
  res.status(200).json({ booleanVector: OpcDataStore.booleanVector.value.value, service });
});
app.get(`${api}/vector/integer/data/value`, (req, res) => {
  res.status(200).json({ integerVector: OpcDataStore.integerVector.value.value, service });
});
app.get(`${api}/vector/float/data/value`, (req, res) => {
  res.status(200).json({ floatVector: OpcDataStore.floatVector.value.value, service });
});
