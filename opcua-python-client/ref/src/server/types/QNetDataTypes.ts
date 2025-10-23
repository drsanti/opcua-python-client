import { DataType, OPCUAServer } from 'node-opcua';

export type QNetLinksOPCUAServer = OPCUAServer;

export type QNetBoolean = DataType.Boolean | boolean;
export type QNetInt8 = DataType.SByte | number;
export type QNetUInt8 = DataType.Byte | number;
export type QNetInt16 = DataType.Int16 | number;
export type QNetUInt16 = DataType.UInt16 | number;
export type QNetInt32 = DataType.Int32 | number;
export type QNetUInt32 = DataType.UInt32 | number;
export type QNetInt64 = DataType.Int64 | number;
export type QNetUInt64 = DataType.UInt64 | number;
export type QNetFloat = DataType.Float | number;
export type QNetDouble = DataType.Double | number;
export type QNetString = DataType.String | string;
export type QNetDateTime = DataType.DateTime;
export type QNetGuid = DataType.Guid | string;
export type QNetByteString = DataType.ByteString | Buffer;
export type QNetBuffer = Buffer;

export type QNetBooleanArray = DataType.Boolean[] | boolean[];
export type QNetInt8Array = DataType.SByte[] | number[];
export type QNetUInt8Array = DataType.Byte[] | number[];
export type QNetInt16Array = DataType.Int16[] | number[];
export type QNetUInt16Array = DataType.UInt16[] | number[];
export type QNetInt32Array = DataType.Int32[] | number[];
export type QNetUInt32Array = DataType.UInt32[] | number[];
export type QNetInt64Array = DataType.Int64[] | number[];
export type QNetUInt64Array = DataType.UInt64[] | number[];
export type QNetFloatArray = DataType.Float[] | number[];
export type QNetDoubleArray = DataType.Double[] | number[];
export type QNetStringArray = DataType.String[] | string[];
export type QNetDateTimeArray = DataType.DateTime[];
export type QNetGuidArray = DataType.Guid[];
export type QNetByteStringArray = DataType.ByteString[] | Buffer[];
export type QNetBufferArray = Buffer[];
