import { NodeId } from "node-opcua";
import { QNetLinksData, QdsNodeId } from "../common";
import { QNetLinksOpcClient } from "./QNetLinksOpcClient";

const run1 = async () => {
  /** Method 1 */
  const client = new QNetLinksOpcClient();
  client.start((client: QNetLinksOpcClient) => {
    client.subscribe(QdsNodeId.QdsDateTime, (dataValue: QNetLinksData) => {
      console.log(dataValue.value.value);
    });
  });
};

//**  npx ts-node-dev .\run.client.ts */
run1();
// run2();
