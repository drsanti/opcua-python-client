import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcConfigMax extends PlcDataObject {
  public flapGateMax: number = 0;
  public waterLevelMax: number = 0;
  public VelocityMax: number = 0;
  public flowRateMax: number = 0;
  public rainfallMax: number = 0;
  public lockUnlockMax: number = 0;

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }
  public update = (array: number[]) => {
    this.values = array;
    this.flapGateMax = array[0];
    this.waterLevelMax = array[1];
    this.VelocityMax = array[2];
    this.flowRateMax = array[3];
    this.rainfallMax = array[4];
    this.lockUnlockMax = array[5];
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
    this.flapGateMax = SimUtils.randomRange(100, 150);
    this.waterLevelMax = SimUtils.randomRange(100, 150);
    this.VelocityMax = SimUtils.randomRange(100, 150);
    this.flowRateMax = SimUtils.randomRange(100, 150);
    this.rainfallMax = SimUtils.randomRange(100, 150);
    this.lockUnlockMax = SimUtils.randomRange(100, 150);
    this.update([this.flapGateMax, this.waterLevelMax, this.VelocityMax, this.flowRateMax, this.rainfallMax, this.lockUnlockMax]);
  };
}
