import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcGateLockUnlock extends PlcDataObject {
  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }
  public update = (array: number[]) => {
    this.values = array;
  };

  public simulate = (enabled: boolean) => {
    this.simEnabled = enabled;
    if (this.simEnabled) {
      this.timer = setInterval(() => this.sim(), 1000);
    } else {
      clearInterval(this.timer);
    }
  };

  protected sim = () => {
    const arr: number[] = [];
    for (let i = 0; i < 10; i++) {
      arr.push(SimUtils.randomRange(1, 2));
    }
    this.update(arr);
  };
}
