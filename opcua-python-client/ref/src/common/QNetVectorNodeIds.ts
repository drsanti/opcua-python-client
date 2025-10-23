import { DataType, VariantArrayType } from 'node-opcua';

export const QNetVectorNodeIds = [
  {
    arrayType: VariantArrayType.Array,
    dataType: DataType.Boolean,
    browseName: 'Qdv.SimVector',
    nodeId: 'ns=1;s=Qdv.SimVector',
  },
  {
    arrayType: VariantArrayType.Array,
    dataType: DataType.Boolean,
    browseName: 'Qdv.BooleanVector',
    nodeId: 'ns=1;s=Qdv.BooleanVector',
  },
  {
    arrayType: VariantArrayType.Array,
    dataType: DataType.UInt16,
    browseName: 'Qdv.IntegerVector',
    nodeId: 'ns=1;s=Qdv.IntegerVector',
  },
  {
    arrayType: VariantArrayType.Array,
    dataType: DataType.Float,
    browseName: 'Qdv.FloatVector',
    nodeId: 'ns=1;s=Qdv.FloatVector',
  },
];
