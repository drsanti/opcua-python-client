import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcConfigCount extends PlcDataObject {
  public flapGateCount: number = 3;
  public waterLevelCount: number = 2;
  public VelocityCount: number = 1;
  public flowRateCount: number = 1;
  public rainfallCount: number = 1;
  public lockUnlockCount: number = 0;

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }
  public update = (array: number[]) => {
    this.values = array;
    this.flapGateCount = array[0];
    this.waterLevelCount = array[1];
    this.VelocityCount = array[2];
    this.flowRateCount = array[3];
    this.rainfallCount = array[4];
    this.lockUnlockCount = array[5];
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
    this.flapGateCount = SimUtils.incrementFromTo(1, 10, this.flapGateCount);
    this.waterLevelCount = SimUtils.incrementFromTo(1, 3, this.waterLevelCount);
    this.VelocityCount = SimUtils.incrementFromTo(1, 3, this.VelocityCount);
    this.flowRateCount = SimUtils.incrementFromTo(1, 3, this.flowRateCount);
    this.rainfallCount = SimUtils.incrementFromTo(1, 3, this.rainfallCount);
    this.lockUnlockCount = SimUtils.incrementFromTo(1, 10, this.lockUnlockCount);
    this.update([this.flapGateCount, this.waterLevelCount, this.VelocityCount, this.flowRateCount, this.rainfallCount, this.lockUnlockCount]);
  };
}
