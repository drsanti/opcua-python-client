import { DataType, Namespace, StatusCodes, UAObject, Variant, VariantArrayType } from 'node-opcua';
import { BooleanVector, FloatVector, IntegerVector } from './QVectorData';

export class QNetLinksVector {
  booleanVector = new BooleanVector();
  integerVector = new IntegerVector();
  floatVector = new FloatVector();

  constructor(namespace: Namespace, parentFolder: UAObject) {
    const MINIMUM_SAMPLING_INTERVAL = 500;

    const QNetLinksVector: UAObject = namespace.addObject({
      organizedBy: parentFolder.nodeId,
      browseName: 'QNetLinks.vector',
    });

    const enableSimulation = (enabled: boolean) => {
      this.booleanVector.simMode(enabled);
      this.integerVector.simMode(enabled);
      this.floatVector.simMode(enabled);
    };

    /** Simulation Enabled */
    let simEnabled = true;
    namespace.addVariable({
      componentOf: QNetLinksVector,
      nodeId: 's=Qdv.SimVector',
      browseName: 'Qdv.SimVector',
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
            console.log(`The Qdv.SimVector data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** BooleanVector */
    namespace.addVariable({
      componentOf: QNetLinksVector,
      nodeId: 's=Qdv.BooleanVector',
      browseName: 'Qdv.BooleanVector',
      dataType: DataType.Boolean,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Boolean,
            arrayType: VariantArrayType.Array,
            value: this.booleanVector.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Boolean && variant.arrayType == VariantArrayType.Array) {
            this.booleanVector.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qdv.BooleanVector data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** IntegerVector */
    namespace.addVariable({
      componentOf: QNetLinksVector,
      nodeId: 's=Qdv.IntegerVector',
      browseName: 'Qdv.IntegerVector',
      dataType: DataType.UInt16,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.UInt16,
            arrayType: VariantArrayType.Array,
            value: this.integerVector.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.UInt16 && variant.arrayType == VariantArrayType.Array) {
            this.integerVector.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qdv.IntegerVector data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });

    /** Float */
    // this.floatData.simMode(true);
    namespace.addVariable({
      componentOf: QNetLinksVector,
      nodeId: 's=Qdv.FloatVector',
      browseName: 'Qdv.FloatVector',
      dataType: DataType.Float,
      minimumSamplingInterval: MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Float,
            arrayType: VariantArrayType.Array,
            value: this.floatVector.getValue(),
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Float && variant.arrayType == VariantArrayType.Array) {
            this.floatVector.setValue(variant.value);
            callback(null, StatusCodes.Good); // Good
            console.log(`The Qdv.FloatVector data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
  }
}
