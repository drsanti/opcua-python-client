import { v4 as uuidv4 } from 'uuid';
import { randomBytes } from 'crypto';
import colors from 'colors';
colors.enable();

import { ByteString, DateTime, DateWithPicoseconds, Double, Guid, Int64, UInt64 } from 'node-opcua';

export abstract class QScalarData {
  public value: any;
  public isSim: boolean;

  constructor() {
    this.isSim = true;
  }

  public abstract getValue(): any;
  public abstract setValue(value: any): void;
  public abstract simMode(enabled: boolean): void;
}

export class BooleanData extends QScalarData {
  constructor() {
    super();
    this.value = false;
  }

  public getValue(): boolean {
    //console.log(performance.now());
    this.value = this.isSim ? !this.value : this.value;
    return this.value;
  }

  public setValue(value: boolean): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class UInt8Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 8) : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class Int8Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 8) - 2 ** 7 : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class UInt16Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 16) : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class Int16Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 16) - 2 ** 15 : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class UInt32Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 32) : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class Int32Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    this.value = this.isSim ? Math.floor(Math.random() * 2 ** 32) - 2 ** 31 : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class UInt64Data extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): UInt64 {
    // Note: export type Int64 = UInt32[];
    const getRandomInt64 = (): UInt64 => {
      const randomBigInt = BigInt(Math.floor(Math.random() * 2 ** 64));

      // Split the BigInt into two UInt32 values
      const lowerUInt32 = Number(randomBigInt & BigInt(0xffffffff));
      const upperUInt32 = Number((randomBigInt >> BigInt(32)) & BigInt(0xffffffff));

      return [lowerUInt32, upperUInt32];
    };

    this.value = this.isSim ? getRandomInt64() : this.value;

    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class Int64Data extends QScalarData {
  constructor() {
    super();
    this.value = [0, 0];
  }

  public getValue(): Int64 {
    // Note: export type Int64 = UInt32[];
    const getRandomInt64 = (): Int64 => {
      const upperBound = BigInt(2) ** BigInt(63); // 2^63
      const randomBigInt = BigInt(Math.floor(Math.random() * Number(upperBound * BigInt(2))) - Number(upperBound));

      // Split the BigInt into two UInt32 values
      const lowerUInt32 = Number(randomBigInt & BigInt(0xffffffff));
      const upperUInt32 = Number((randomBigInt >> BigInt(32)) & BigInt(0xffffffff));

      return [lowerUInt32, upperUInt32];
    };

    this.value = this.isSim ? getRandomInt64() : this.value;

    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class FloatData extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): number {
    const getRandomFloat = () => {
      // Generate a random number between 0 and 1
      const randomValue = Math.random();

      // Scale and shift the random value to fit within the range of a Float
      const minValue = -3.4 * Math.pow(10, 38); // Minimum value of a Float
      const maxValue = 3.4 * Math.pow(10, 38); // Maximum value of a Float
      const scaledValue = randomValue * (maxValue - minValue) + minValue;

      return scaledValue;
    };

    this.value = this.isSim ? getRandomFloat() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class DoubleData extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): Double {
    const getRandomDouble = (): Double => {
      //const low = -1.7 * Math.pow(10, 308);
      //const high = 1.7 * Math.pow(10, 308);
      const buffer = new ArrayBuffer(8);
      const view = new DataView(buffer);

      // Generate two random 32-bit integers
      const randomInt1 = Math.floor(Math.random() * 0xffffffff);
      const randomInt2 = Math.floor(Math.random() * 0xffffffff);

      // Combine the two integers to form a double value
      view.setUint32(0, randomInt1);
      view.setUint32(4, randomInt2);

      const value = view.getFloat64(0);
      return value;
    };

    this.value = this.isSim ? getRandomDouble() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class StringData extends QScalarData {
  constructor() {
    super();
    this.value = 'abc';
  }

  public getValue(): string {
    const getRandomString = (): string => {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=[]{}|;:,.<>?';
      let result = '';
      const charactersLength = characters.length;
      for (let i = 0; i < 32; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
      }
      return result;
    };

    this.value = this.isSim ? getRandomString() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class DateTimeData extends QScalarData {
  constructor() {
    super();
    this.value = 0;
  }

  public getValue(): DateTime {
    const getDataTime = (): DateTime => {
      const date = new Date() as DateWithPicoseconds;
      const picoseconds = process.hrtime.bigint() % BigInt(1000000000000000); // Getting a value less than a trillion
      date.picoseconds = Number(picoseconds); // Convert BigInt to number
      return date;
    };

    this.value = this.isSim ? getDataTime() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class GuidData extends QScalarData {
  constructor() {
    super();
    this.value = uuidv4();
  }

  public getValue(): Guid {
    const getGuid = (): Guid => {
      return uuidv4();
    };

    this.value = this.isSim ? getGuid() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class ByteStringData extends QScalarData {
  constructor() {
    super();
    this.value = uuidv4();
  }

  public getValue(): ByteString {
    const getByteSting = (): ByteString => {
      return randomBytes(16);
    };

    this.value = this.isSim ? getByteSting() : this.value;
    return this.value;
  }

  public setValue(value: number): void {
    this.value = value;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}
