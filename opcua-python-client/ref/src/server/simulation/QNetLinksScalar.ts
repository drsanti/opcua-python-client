import { DataType, Namespace, StatusCodes, UAObject, Variant, VariantArrayType } from 'node-opcua';
import {
  BooleanData,
  ByteStringData,
  DateTimeData,
  DoubleData,
  FloatData,
  GuidData,
  Int16Data,
  Int32Data,
  Int64Data,
  Int8Data,
  StringData,
  UInt16Data,
  UInt32Data,
  UInt64Data,
  UInt8Data,
} from './QScalarData';

export class QNetLinksScalar {
  booleanData = new BooleanData();
  floatData = new FloatData();
  doubleData = new DoubleData();
  stringData = new StringData();
  dateTimeData = new DateTimeData();
  guidData = new GuidData();
  byteStringData = new ByteStringData();

  int8Data = new Int8Data();
  int16Data = new Int16Data();
  int32Data = new Int32Data();
  int64Data = new Int64Data();

  uint8Data = new UInt8Data();
  uint16Data = new UInt16Data();
  uint32Data = new UInt32Data();
  uint64Data = new UInt64Data();

  constructor(namespace: Namespace, parentFolder: UAObject) {
    const MINIMUM_SAMPLING_INTERVAL = 500;

    const QNetLinksScalar: UAObject = namespace.addObject({
      organizedBy: parentFolder.nodeId,
      browseName: 'QNetLinks.scalar',
    });

    const enableSimulation = (enabled: boolean) => {
      this.booleanData.simMode(enabled);
      this.floatData.simMode(enabled);
      this.doubleData.simMode(enabled);
      this.stringData.simMode(enabled);
      this.dateTimeData.simMode(enabled);
      this.guidData.simMode(enabled);
      this.booleanData.simMode(enabled);
      this.byteStringData.simMode(enabled);

      this.int8Data.simMode(enabled);
      this.int16Data.simMode(enabled);
      this.int32Data.simMode(enabled);
      this.int64Data.simMode(enabled);

      this.uint8Data.simMode(enabled);
      this.uint16Data.simMode(enabled);
      this.uint32Data.simMode(enabled);
      this.uint64Data.simMode(enabled);
    };

    /** Simulation Enabled */
    let simEnabled = true;
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.SimScalar',
      browseName: 'Qds.SimScalar',
      dataType: DataType.Boolean,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Boolean,
            value: simEnabled,
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Boolean) {
            simEnabled = variant.value;
            enableSimulation(simEnabled);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.SimScalar data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Boolean */

    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Boolean',
      browseName: 'Qds.Boolean',
      dataType: DataType.Boolean,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Boolean,
            value: this.booleanData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Boolean) {
            this.booleanData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Boolean data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Int8 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Int8',
      browseName: 'Qds.Int8',
      dataType: DataType.SByte,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.SByte,
            value: this.int8Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.SByte) {
            this.int8Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Int8 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** UInt8 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.UInt8',
      browseName: 'Qds.UInt8',
      dataType: DataType.Byte,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Byte,
            value: this.uint8Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Byte) {
            this.uint8Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.UInt8 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Int16 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Int16',
      browseName: 'Qds.Int16',
      dataType: DataType.Int16,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Int16,
            value: this.int16Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Int16) {
            this.int16Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Int16 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** UInt16 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.UInt16',
      browseName: 'Qds.UInt16',
      dataType: DataType.UInt16,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.UInt16,
            value: this.uint16Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.UInt16) {
            this.uint16Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.UInt16 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Int32 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Int32',
      browseName: 'Qds.Int32',
      dataType: DataType.Int32,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Int32,
            value: this.int32Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Int32) {
            this.int32Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Int32 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** UInt32 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.UInt32',
      browseName: 'Qds.UInt32',
      dataType: DataType.UInt32,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.UInt32,
            value: this.uint32Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.UInt32) {
            this.uint32Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.UInt32 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Int64 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Int64',
      browseName: 'Qds.Int64',
      dataType: DataType.Int64,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Int64,
            arrayType: VariantArrayType.Array, // Specify arrayType for Int64
            value: this.int64Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Int64 && variant.arrayType == VariantArrayType.Array) {
            this.int64Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Int64 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** UInt64 */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.UInt64',
      browseName: 'Qds.UInt64',
      dataType: DataType.UInt64,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.UInt64,
            arrayType: VariantArrayType.Array,
            value: this.uint64Data.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.UInt64 && variant.arrayType == VariantArrayType.Array) {
            this.uint64Data.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.UInt64 data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Float */
    // this.floatData.simMode(true);
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Float',
      browseName: 'Qds.Float',
      dataType: DataType.Float,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Float,
            value: this.floatData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Float) {
            this.floatData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Float data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Double */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Double',
      browseName: 'Qds.Double',
      dataType: DataType.Double,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Double,
            value: this.doubleData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Double) {
            this.doubleData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Double data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** String */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.String',
      browseName: 'Qds.String',
      dataType: DataType.String,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.String,
            value: this.stringData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.String) {
            this.stringData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.String data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** DateTime */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.DateTime',
      browseName: 'Qds.DateTime',
      dataType: DataType.DateTime,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.DateTime,
            value: this.dateTimeData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.DateTime) {
            this.dateTimeData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.DateTime data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Guid */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.Guid',
      browseName: 'Qds.Guid',
      dataType: DataType.Guid,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Guid,
            value: this.guidData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Guid) {
            this.guidData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.Guid data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** ByteString */
    namespace.addVariable({
      componentOf: QNetLinksScalar,
      nodeId: 's=Qds.ByteString',
      browseName: 'Qds.ByteString',
      dataType: DataType.ByteString,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.ByteString,
            value: this.byteStringData.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.ByteString) {
            this.byteStringData.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qds.ByteString data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
  }
}
