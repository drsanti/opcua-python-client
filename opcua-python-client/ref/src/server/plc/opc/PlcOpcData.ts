import { DataType, Namespace, StatusCodes, UAObject, Variant, VariantArrayType } from 'node-opcua';
import { PlcUserInfo } from '../data/PlcUserInfo.data';
import { PlcDataObject } from '../data/PlcDataObject';

export class PlcOpcData {
  private MINIMUM_SAMPLING_INTERVAL = 1000;

  private plc: UAObject;

  private objects: PlcDataObject[] = [];

  /// Constructor
  constructor(private namespace: Namespace, private parentFolder: UAObject) {
    this.plc = namespace.addObject({
      organizedBy: parentFolder.nodeId,
      browseName: 'PlcOpcData',
    });

    /** Simulation Enabled */
    let simEnabled = true;
    namespace.addVariable({
      componentOf: this.plc,
      nodeId: 's=UseSimulation',
      browseName: 'UseSimulation',
      dataType: DataType.Boolean,
      minimumSamplingInterval: this.MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Boolean,
            value: simEnabled,
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Boolean) {
            simEnabled = variant.value;
            this.simulate(simEnabled);
            callback(null, StatusCodes.Good); // Good
            console.log(`The UseSimulation data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
  }

  public addVariable = (name: string, plcData: PlcDataObject) => {
    this.objects.push(plcData);

    this.namespace.addVariable({
      componentOf: this.plc,
      nodeId: `s=${name}`,
      browseName: name,
      dataType: DataType.Int16,
      minimumSamplingInterval: this.MINIMUM_SAMPLING_INTERVAL,
      value: {
        get: () =>
          new Variant({
            dataType: DataType.Int16,
            arrayType: VariantArrayType.Array,
            value: plcData.values,
          }),
        set: (variant, callback) => {
          if (variant.dataType === DataType.Int16 && variant.arrayType == VariantArrayType.Array) {
            plcData.values = variant.value;
            callback(null, StatusCodes.Good); // Good
            console.log(`The ${name} data is changed to "${variant.value}"`.green);
          } else {
            callback(new Error('Invalid data type'), StatusCodes.BadTypeMismatch); // Error
          }
        },
      },
    });
  };

  public simulate = (enabled: boolean) => {
    this.objects.map((o) => o.simulate(enabled));
  };
}
