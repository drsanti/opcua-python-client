import colors from 'colors';

import {
  AttributeIds,
  OPCUAClient,
  DataValue,
  TimestampsToReturn,
  ClientSubscription,
  ClientSession,
  ClientMonitoredItem,
  MessageSecurityMode,
  SecurityPolicy,
  ReadValueIdOptions,
  MonitoringParametersOptions,
  MonitoringMode,
  NodeIdLike,
  WriteValue,
  DataType,
  NodeId,
  Variant,
  StatusCode,
  VariantArrayType,
} from 'node-opcua';

import { QNetSystemConfig } from '../common/QNetSystemConfig';

colors.enable();

const endpointUrl = `opc.tcp://${QNetSystemConfig.opcServer.hostname}:${QNetSystemConfig.opcServer.port}${QNetSystemConfig.opcServer.path}`;
const clientName = QNetSystemConfig.opcClient.name; // `QNetLinks.opc.service`;
const serverName = QNetSystemConfig.opcServer.name;

export class QNetLinksOpcClient {
  private client!: OPCUAClient;
  private session!: ClientSession;
  private subscription!: ClientSubscription;
  constructor() {}

  public subscribe = async (nodeId: NodeIdLike, callback: (dataValue: DataValue) => void) => {
    try {
      const itemToMonitor: ReadValueIdOptions = { nodeId: nodeId, attributeId: AttributeIds.Value };
      const requestedParameters: MonitoringParametersOptions = { samplingInterval: 1000, discardOldest: true, queueSize: 5 };
      const monitoredItem: ClientMonitoredItem = await this.subscription.monitor(itemToMonitor, requestedParameters, TimestampsToReturn.Both, MonitoringMode.Reporting);

      /** If the data on the server is changed, this callback is executed */
      monitoredItem.on('changed', (dataValue: DataValue) => {
        callback(dataValue);
      });
    } catch (err) {
      console.log('Error !!!', err);
    }
  };

  public async start(callback?: (client: QNetLinksOpcClient) => void): Promise<QNetLinksOpcClient> {
    try {
      /** Create Client */
      this.client = OPCUAClient.create({
        applicationName: clientName,
        securityMode: MessageSecurityMode.None,
        securityPolicy: SecurityPolicy.None,
        endpointMustExist: false,
        connectionStrategy: {
          maxRetry: 10,
          initialDelay: 1000,
          maxDelay: 10 * 1000,
        },
      });
      /** Backoff */
      this.client.on('backoff', () => console.log(`${clientName} retrying connection'}`.yellow));

      /** */
      this.client.on('connection_reestablished', () => console.log(`${clientName} connected to ${serverName}`.green));

      /** Connect to Server */
      console.log(`${clientName} connecting to ${endpointUrl}`.blue);
      await this.client.connect(endpointUrl);
      console.clear();
      console.log(`\n\n`);
      console.log(`${clientName} connected to ${serverName}`.green);

      let ep = endpointUrl.toString();
      if (ep.includes('127.0.0.1') || ep.includes('localhost')) {
        console.log(`   Local EndpointURL: ${ep.replace(`127.0.0.1`, `localhost`)}`.blue);
        console.log(`   Local EndpointURL: ${ep.replace(`localhost`, `127.0.0.1`)}`.blue);
      } else {
        console.log(`   Global EndpointURL: ${endpointUrl}`.blue);
      }

      /** Create Session */
      this.session = await this.client.createSession();

      /** Create  Subscription*/
      this.subscription = (await this.session!.createSubscription2({
        publishingEnabled: true, //  If set to false, the server will not send any notifications for this subscription.

        //requestedLifetimeCount: 100, // This parameter specifies the maximum number of notifications that the server should attempt to send before considering the subscription expired.
        //requestedPublishingInterval: 1000, // The requested interval, in milliseconds, at which the server should attempt to publish notifications to the client.
        //requestedMaxKeepAliveCount: 100,
        //maxNotificationsPerPublish: 1,
        //
        requestedPublishingInterval: 3000,
        priority: 10,
      })) as ClientSubscription;

      /** Callbacks */
      this.subscription
        .on('started', () => console.log(`${clientName} subscription started - subscriptionId = ${this.subscription.subscriptionId}`))
        .on('keepalive', () => console.log(`${clientName} keepalive`))
        .on('terminated', () => console.log(`${clientName} subscription terminated`));

      /** Callback */
      if (callback != null) {
        callback(this);
      }
    } catch (err) {
      console.log('Error !!!', err);
    }
    return this;
  }

  public async write(nodeId: string | NodeId, iValue: number) {
    try {
      const nodesToWrite = [
        {
          nodeId: nodeId,
          attributeId: AttributeIds.Value,
          value: /*new DataValue(*/ {
            value: {
              /* Variant */ dataType: DataType.Int16,
              arrayType: VariantArrayType.Scalar,
              value: iValue,
            },
          },
        },
      ];

      const statusCode = await this.session.write(nodesToWrite);
      if (statusCode[0].isGood()) {
        // console.log(`Write [${iValue}] to ${nodeId}`);
      } else {
        console.log(`Write [${iValue}] to ${nodeId} failed`);
      }
    } catch (err) {
      // console.log('Error writing to node:', err);
      console.log(`Error writing to ${nodeId}. Restart session.`);
    }

    return this;
  }

  /**
   * Write array of integers to the OPC server.
   */
  public async writeIntArray(nodeId: string | NodeId, arrData: number[]) {
    try {
      const nodesToWrite = [
        {
          nodeId: nodeId,
          attributeId: AttributeIds.Value,
          value: /*new DataValue(*/ {
            value: {
              /* Variant */ dataType: DataType.Int16,
              arrayType: VariantArrayType.Array,
              value: arrData,
            },
          },
        },
      ];

      const statusCode = await this.session.write(nodesToWrite);
      if (statusCode[0].isGood()) {
        // console.log(`Write [${arrData}] to ${nodeId}`);
      } else {
        console.log(`Write [${arrData}] to ${nodeId} failed`);
      }
    } catch (err) {
      console.log(`Error writing to ${nodeId}. Restart session.`);
    }

    return this;
  }
}
