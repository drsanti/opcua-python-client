/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  OPCUAServer,
  AddressSpace,
  Namespace,
  UAObject,
  nodesets,
  UARootFolder,
  UAObjectsFolder,
  ServerSession,
  DataType,
  VariantArrayType,
  Variant,
  StatusCodes,
  UAVariable,
} from 'node-opcua';
export {} from 'node-opcua-date-time';
import colors from 'colors';

import { QNetSystemConfig } from '../common/QNetSystemConfig';
import {
  QNetAddBooleanArrayOptions,
  QNetAddBooleanOptions,
  QNetAddByteArrayStringOptions,
  QNetAddByteStringOptions,
  QNetAddDateTimeArrayOptions,
  QNetAddDateTimeOptions,
  QNetAddDoubleArrayOptions,
  QNetAddDoubleOptions,
  QNetAddFloatArrayOptions,
  QNetAddFloatOptions,
  QNetAddGuidArrayOptions,
  QNetAddGuidOptions,
  QNetAddInt16ArrayOptions,
  QNetAddInt16Options,
  QNetAddInt32ArrayOptions,
  QNetAddInt32Options,
  QNetAddInt64ArrayOptions,
  QNetAddInt64Options,
  QNetAddInt8ArrayOptions,
  QNetAddInt8Options,
  QNetAddStringArrayOptions,
  QNetAddStringOptions,
  QNetAddUInt16ArrayOptions,
  QNetAddUInt16Options,
  QNetAddUInt32ArrayOptions,
  QNetAddUInt32Options,
  QNetAddUInt64ArrayOptions,
  QNetAddUInt64Options,
  QNetAddUInt8ArrayOptions,
  QNetAddUInt8Options,
  QNetAddVarOptions,
  QNetLinksOpcServerConfig as QNetOpcServerConfig,
} from './interfaces/QNetAddVariableInterfaces';
colors.enable();

export class QNetOpcServer {
  private server!: OPCUAServer;
  private addressSpace!: AddressSpace;
  private namespace!: Namespace;
  private rootFolder!: UARootFolder;
  private objectsFolder!: UAObjectsFolder;
  private qNetlinksFolder!: UAObject;

  constructor(private config?: QNetOpcServerConfig) {
    this.config = this.config ?? {
      name: QNetSystemConfig.opcServer.name,
      hostname: QNetSystemConfig.opcServer.hostname,
      path: QNetSystemConfig.opcServer.path,
      port: QNetSystemConfig.opcServer.port,
    };
  }

  public scalar!: QNetScalarVariable;
  public array!: QNetArrayVariable;
  public getServer = () => this.server;
  public getAddressSpace = () => this.addressSpace;
  public getNamespace = () => this.namespace;
  public getRootFolder = () => this.rootFolder;
  public getObjectFolder = () => this.objectsFolder;
  public getQnetLinksFolder = () => this.qNetlinksFolder;
  public getPort = () => this.server.endpoints[0].port;
  public getEndpointUrl = () => this.server.endpoints[0].endpointDescriptions()[0].endpointUrl;

  public addFolder = (folderId: string, parentFolder?: UAObject): UAObject => {
    const parent = parentFolder ?? this.getQnetLinksFolder();
    const namespace = this.getNamespace();
    const folder = namespace.addFolder(parent, {
      browseName: `${folderId}`,
      nodeId: `s=${folderId}`,
    });
    return folder;
  };

  public addObject = (objectId: string, parentFolder?: UAObject): UAObject => {
    const parent = parentFolder ?? this.getQnetLinksFolder();
    const namespace = this.getNamespace();
    const opcObject: UAObject = namespace.addObject({
      organizedBy: parent.nodeId,
      browseName: `${objectId}`,
      nodeId: `s=${objectId}`,
    });
    return opcObject;
  };

  private init = async () => {
    /** Create server */
    this.server = await this.createServer(this.config!);

    /** Address Space */
    this.addressSpace = this.server.engine.addressSpace as AddressSpace;

    /** Namespace */
    this.namespace = this.addressSpace.getOwnNamespace();

    /** Root Folders */
    this.rootFolder = this.addressSpace.rootFolder;

    /** Objects Folder */
    this.objectsFolder = this.rootFolder.objects;

    /** Create a folder named `Simulation` in the `Root/Objects` */
    this.qNetlinksFolder = this.namespace.addFolder(this.objectsFolder, {
      browseName: 'QNetLinks',
      nodeId: 's=QNetLinks',
    });

    /** Start */
    // this.start();
  };

  public start = (): Promise<QNetOpcServer> => {
    return new Promise((resolve, reject) => {
      const startAsync = async () => {
        try {
          await this.init();
          this.server.start(() => {
            const port = this.server.endpoints[0].port;
            const endpointUrl = this.server.endpoints[0].endpointDescriptions()[0].endpointUrl;
            console.log(`QNetLinks.opc.server is running`.green);
            console.log(`  Server Port: ${port}`.blue);
            console.log(`  EndpointURL: ${endpointUrl}`.blue);

            this.scalar = new QNetScalarVariable(this.getNamespace());
            this.array = new QNetArrayVariable(this.getNamespace());
            resolve(this);
          });
        } catch (err) {
          reject(err);
        }
      };
      startAsync();
    });
  };

  /*
    public start = (): Promise<QNetOpcServer> => {
    return new Promise(async (resolve, reject) => {
      await this.init();
      this.server.start(() => {
        const port = this.server.endpoints[0].port;
        const endpointUrl = this.server.endpoints[0].endpointDescriptions()[0].endpointUrl;
        console.log(`QNetLinks.opc.server is running`.green);
        console.log(`  Server Port: ${port}`.blue);
        console.log(`  EndpointURL: ${endpointUrl}`.blue);

        this.scalar = new QNetScalarVariable(this.getNamespace());
        this.array = new QNetArrayVariable(this.getNamespace());
        resolve(this);
      });
    });
  };
   */

  private createServer = async (config: QNetOpcServerConfig) => {
    const server: OPCUAServer = new OPCUAServer({
      hostname: config.hostname,
      resourcePath: config.path,
      port: config.port,

      buildInfo: {
        productName: config.name,
        buildNumber: '1000',
        buildDate: new Date(2024, 3, 1), // y, m ,d
      },

      nodeset_filename: [nodesets.standard],
    });

    /** Client requests to create a new session */
    server.on('create_session', (session: ServerSession) => {
      // console.log(`${session.clientDescription?.applicationUri}`);
      // console.log(`${session.clientDescription?.productUri}`);
      // console.log(`${session.clientDescription?.applicationName}`);
      // console.log(`${session.clientDescription?.applicationType}`);
      // console.log(`${session.clientDescription?.gatewayServerUri}`);
      // console.log(`${session.clientDescription?.discoveryProfileUri}`);
      // console.log(`${session.clientDescription?.discoveryUrls}`);
      console.log(`Client ${session.clientDescription?.applicationName.toString().split('text=')[1]} connected`.green);
    });

    await server.initialize();
    console.clear();
    console.log(`QNetLinks.opc.server is successfully initialized`.green);
    return server;
  };
}

/********************************************************************/

export class QNetScalarVariable {
  constructor(private namespace: Namespace) {}

  /** Add variable to parent object */
  public addVariable = (opts: QNetAddVarOptions) => {
    /// Extract properties
    const variableId = opts.variableId;
    const dataType = opts.dataType;
    const arrayType = opts.arrayType;
    const parentObject = opts.parentObject;
    const getValue = opts.getValue;
    const setValue = opts.setValue;
    const minimumSamplingInterval = opts.minimumSamplingInterval ?? 500;

    const variable: UAVariable = this.namespace.addVariable({
      componentOf: parentObject,
      nodeId: `s=${variableId}`,
      browseName: `${variableId}`,
      dataType: dataType,
      minimumSamplingInterval: minimumSamplingInterval ?? 250,
      value: {
        /** Client requests to read */
        get: () =>
          new Variant({
            dataType: dataType,
            arrayType: arrayType,
            value: getValue(),
          }),
        /** Client requests to write */
        set: (variant, callback) => {
          if (variant.dataType === dataType && variant.arrayType == arrayType) {
            callback(null, StatusCodes.Good); // Good
            setValue(variant.value);
            //console.log(`The ${variableId} data is changed to "${newVal}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
    return variable;
  };

  /** Boolean */
  public addBoolean = (opts: QNetAddBooleanOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Boolean, arrayType: VariantArrayType.Scalar });
  };

  /** Int8 */
  public addInt8 = (opts: QNetAddInt8Options) => {
    return this.addVariable({ ...opts, dataType: DataType.SByte, arrayType: VariantArrayType.Scalar });
  };

  /** UInt8 */
  public addUInt8 = (opts: QNetAddUInt8Options) => {
    return this.addVariable({ ...opts, dataType: DataType.Byte, arrayType: VariantArrayType.Scalar });
  };

  /** Int16 */
  public addInt16 = (opts: QNetAddInt16Options) => {
    return this.addVariable({ ...opts, dataType: DataType.Int16, arrayType: VariantArrayType.Scalar });
  };

  /** UInt16 */
  public addUInt16 = (opts: QNetAddUInt16Options) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt16, arrayType: VariantArrayType.Scalar });
  };

  /** Int32 */
  public addInt32 = (opts: QNetAddInt32Options) => {
    return this.addVariable({ ...opts, dataType: DataType.Int32, arrayType: VariantArrayType.Scalar });
  };

  /** UInt32 */
  public addUInt32 = (opts: QNetAddUInt32Options) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt32, arrayType: VariantArrayType.Scalar });
  };

  /** Int64 */
  public addInt64 = (opts: QNetAddInt64Options) => {
    return this.addVariable({ ...opts, dataType: DataType.Int64, arrayType: VariantArrayType.Array });
  };

  /** UInt64 */
  public addUInt64 = (opts: QNetAddUInt64Options) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt64, arrayType: VariantArrayType.Array });
  };

  /** Float */
  public addFloat = (opts: QNetAddFloatOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Float, arrayType: VariantArrayType.Scalar });
  };

  /** Double */
  public addDouble = (opts: QNetAddDoubleOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Double, arrayType: VariantArrayType.Scalar });
  };

  /** String */
  public addString = (opts: QNetAddStringOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.String, arrayType: VariantArrayType.Scalar });
  };

  /** DateTime */
  public addDateTime = (opts: QNetAddDateTimeOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.DateTime, arrayType: VariantArrayType.Scalar });
  };

  /** GUID */
  public addGuid = (opts: QNetAddGuidOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Guid, arrayType: VariantArrayType.Scalar });
  };

  /** ByteString */
  public addByteString = (opts: QNetAddByteStringOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Byte, arrayType: VariantArrayType.Scalar });
  };
}

export class QNetArrayVariable {
  constructor(private namespace: Namespace) {}

  /** Add variable to parent object */
  public addVariable = (opts: QNetAddVarOptions) => {
    /// Extract properties
    const variableId = opts.variableId;
    const dataType = opts.dataType;
    const arrayType = opts.arrayType;
    const parentObject = opts.parentObject;
    const getValue = opts.getValue;
    const setValue = opts.setValue;
    const minimumSamplingInterval = opts.minimumSamplingInterval ?? 500;

    const variable: UAVariable = this.namespace.addVariable({
      componentOf: parentObject,
      nodeId: `s=${variableId}`,
      browseName: `${variableId}`,
      dataType: dataType,
      minimumSamplingInterval: minimumSamplingInterval ?? 100,
      value: {
        /** Client requests to read */
        get: () =>
          new Variant({
            dataType: dataType,
            arrayType: arrayType,
            value: getValue(),
          }),
        /** Client requests to write */
        set: (variant, callback) => {
          if (variant.dataType === dataType && variant.arrayType == arrayType) {
            setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The ${variableId} data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
    return variable;
  };

  /** Boolean[] */
  public addBooleanArray = (opts: QNetAddBooleanArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Boolean, arrayType: VariantArrayType.Array });
    //return this.addVariable(variableId, DataType.Boolean, VariantArrayType.Array, parentObject, getValue, setValue);
  };

  /** Int8[] */
  public addInt8Array = (opts: QNetAddInt8ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.SByte, arrayType: VariantArrayType.Array });
    //return this.addVariable(variableId, DataType.SByte, VariantArrayType.Array, parentObject, getValue, setValue);
  };

  /** UInt8[] */
  public addUInt8Array = (opts: QNetAddUInt8ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Byte, arrayType: VariantArrayType.Array });
    //return this.addVariable(variableId, DataType.Byte, VariantArrayType.Array, parentObject, getValue, setValue);
  };

  /** Int16[] */
  public addInt16Array = (opts: QNetAddInt16ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Int16, arrayType: VariantArrayType.Array });
  };

  /** UInt16[] */
  public addUInt16Array = (opts: QNetAddUInt16ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt16, arrayType: VariantArrayType.Array });
  };

  /** Int32[] */
  public addInt32Array = (opts: QNetAddInt32ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Int32, arrayType: VariantArrayType.Array });
  };

  /** UInt32[] */
  public addUInt32Array = (opts: QNetAddUInt32ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt32, arrayType: VariantArrayType.Array });
  };

  /** Int64[] */
  public addInt64Array = (opts: QNetAddInt64ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Int64, arrayType: VariantArrayType.Array });
  };

  /** UInt64[] */
  public addUInt64Array = (opts: QNetAddUInt64ArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.UInt64, arrayType: VariantArrayType.Array });
  };

  /** Float[] */
  public addFloatArray = (opts: QNetAddFloatArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Float, arrayType: VariantArrayType.Array });
  };

  /** Double */
  public addDoubleArray = (opts: QNetAddDoubleArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Double, arrayType: VariantArrayType.Array });
  };

  /** String */
  public addStringArray = (opts: QNetAddStringArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.String, arrayType: VariantArrayType.Array });
  };

  /** DateTime */
  public addDateTimeArray = (opts: QNetAddDateTimeArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.DateTime, arrayType: VariantArrayType.Array });
  };

  /** GUID */
  public addGuidArray = (opts: QNetAddGuidArrayOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.Guid, arrayType: VariantArrayType.Array });
  };

  /** ByteString */
  public addByteStringArray = (opts: QNetAddByteArrayStringOptions) => {
    return this.addVariable({ ...opts, dataType: DataType.ByteString, arrayType: VariantArrayType.Array });
  };
}
