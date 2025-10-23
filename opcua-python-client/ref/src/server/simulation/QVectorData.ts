import { Float, UInt16 } from 'node-opcua';

export abstract class QVectorData {
  public length: number;
  public values: any[];
  public isSim: boolean;

  constructor() {
    this.length = 5;
    this.isSim = true;
    this.values = [];
  }

  public abstract getValue(): any;
  public abstract setValue(value: any): void;
  public abstract simMode(enabled: boolean): void;
}

export class BooleanVector extends QVectorData {
  constructor() {
    super();
    this.values = [];
  }

  public getValue(): boolean[] {
    const generate = () => {
      const vec: boolean[] = [];
      for (let i = 0; i < this.length; i++) {
        vec.push(Math.random() >= 0.5);
      }
      return vec;
    };
    this.values = this.isSim ? generate() : this.values;
    return this.values;
  }

  public setValue(values: boolean[]): void {
    this.values = values;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class IntegerVector extends QVectorData {
  constructor() {
    super();
    this.values = [];
  }

  public getValue(): UInt16[] {
    const generate = () => {
      const vec: UInt16[] = [];
      for (let i = 0; i < this.length; i++) {
        vec.push(Math.floor(Math.random() * 2 ** 16));
      }
      return vec;
    };
    this.values = this.isSim ? generate() : this.values;
    return this.values;
  }

  public setValue(values: UInt16[]): void {
    this.values = values;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}

export class FloatVector extends QVectorData {
  constructor() {
    super();
    this.values = [];
  }

  public getValue(): Float[] {
    const generate = () => {
      const vec: Float[] = [];
      for (let i = 0; i < this.length; i++) {
        vec.push(Math.random() * 100.0);
      }
      return vec;
    };
    this.values = this.isSim ? generate() : this.values;
    return this.values;
  }

  public setValue(values: Float[]): void {
    this.values = values;
  }

  public simMode(enabled: boolean): void {
    this.isSim = enabled;
  }
}
