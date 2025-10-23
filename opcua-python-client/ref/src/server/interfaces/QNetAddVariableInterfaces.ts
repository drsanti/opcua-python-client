import { DataType, DateTime, UAObject, VariantArrayType } from 'node-opcua';

import {
  QNetBoolean,
  QNetBuffer,
  QNetDateTime,
  QNetDouble,
  QNetFloat,
  QNetGuid,
  QNetInt16,
  QNetInt32,
  QNetInt8,
  QNetString,
  QNetUInt16,
  QNetUInt32,
  QNetUInt8,
} from '../types/QNetDataTypes';

export interface QNetLinksOpcServerConfig {
  name: string;
  hostname: string; // hostname, e.g., 127.0.0.1, bits-fusion.com
  path: string;
  port: number;
}

interface QNetAddVarBaseOptions {
  variableId: string;
  parentObject: UAObject;
  minimumSamplingInterval?: number;
}

export interface QNetAddVarOptions extends QNetAddVarBaseOptions {
  dataType: DataType;
  arrayType: VariantArrayType;
  getValue: () => any;
  setValue: (value: any) => void;
}

/*****************************************************************************/
/*                       SCALAR VARIABLE INTERFACES                          */
/*****************************************************************************/

export interface QNetAddBooleanOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetBoolean;
  setValue: (value: QNetBoolean) => void;
}

export interface QNetAddInt8Options extends QNetAddVarBaseOptions {
  getValue: () => QNetInt8;
  setValue: (value: QNetInt8) => void;
}

export interface QNetAddUInt8Options extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt8;
  setValue: (value: QNetUInt8) => void;
}

export interface QNetAddInt16Options extends QNetAddVarBaseOptions {
  getValue: () => QNetInt16;
  setValue: (value: QNetInt16) => void;
}

export interface QNetAddUInt16Options extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt16;
  setValue: (value: QNetUInt16) => void;
}

export interface QNetAddInt32Options extends QNetAddVarBaseOptions {
  getValue: () => QNetInt32;
  setValue: (value: QNetInt32) => void;
}

export interface QNetAddUInt32Options extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt32;
  setValue: (value: QNetUInt32) => void;
}

export interface QNetAddInt64Options extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt32[][];
  setValue: (value: QNetUInt32[][]) => void;
}

export interface QNetAddUInt64Options extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt32[][];
  setValue: (value: QNetUInt32[][]) => void;
}

export interface QNetAddFloatOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetFloat;
  setValue: (value: QNetFloat) => void;
}

export interface QNetAddDoubleOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetDouble;
  setValue: (value: QNetDouble) => void;
}

export interface QNetAddStringOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetString;
  setValue: (value: QNetString) => void;
}

export interface QNetAddDateTimeOptions extends QNetAddVarBaseOptions {
  getValue: () => DateTime;
  setValue: (value: DateTime) => void;
}

export interface QNetAddGuidOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetGuid;
  setValue: (value: QNetGuid) => void;
}

export interface QNetAddByteStringOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetBuffer | Buffer;
  setValue: (value: QNetBuffer | Buffer) => void;
}

/*****************************************************************************/
/*                        ARRAY VARIABLE INTERFACES                          */
/*****************************************************************************/

export interface QNetAddBooleanArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetBoolean[];
  setValue: (value: QNetBoolean[]) => void;
}

export interface QNetAddInt8ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetInt8[];
  setValue: (value: QNetInt8[]) => void;
}

export interface QNetAddUInt8ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt8[];
  setValue: (value: QNetUInt8[]) => void;
}

export interface QNetAddInt16ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetInt16[];
  setValue: (value: QNetInt16[]) => void;
}

export interface QNetAddUInt16ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt16[];
  setValue: (value: QNetUInt16[]) => void;
}

export interface QNetAddInt32ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetInt32[];
  setValue: (value: QNetInt32[]) => void;
}

export interface QNetAddUInt32ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetUInt32[];
  setValue: (value: QNetUInt32[]) => void;
}

export interface QNetAddInt64ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => [low: QNetUInt32, high: QNetUInt32][];
  setValue: (value: [low: QNetUInt32, high: QNetUInt32][]) => void;
}

export interface QNetAddUInt64ArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => [low: QNetUInt32, high: QNetUInt32][];
  setValue: (value: [low: QNetUInt32, high: QNetUInt32][]) => void;
}

export interface QNetAddFloatArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetFloat[];
  setValue: (value: QNetFloat[]) => void;
}

export interface QNetAddDoubleArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetDouble[];
  setValue: (value: QNetDouble[]) => void;
}

export interface QNetAddStringArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetString[];
  setValue: (value: QNetString[]) => void;
}

export interface QNetAddDateTimeArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetDateTime[];
  setValue: (value: QNetDateTime[]) => void;
}

export interface QNetAddGuidArrayOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetGuid[];
  setValue: (value: QNetGuid[]) => void;
}

export interface QNetAddByteArrayStringOptions extends QNetAddVarBaseOptions {
  getValue: () => QNetBuffer[];
  setValue: (value: QNetBuffer[]) => void;
}
