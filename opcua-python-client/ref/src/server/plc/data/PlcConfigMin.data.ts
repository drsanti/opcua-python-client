import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcConfigMin extends PlcDataObject {
  public flapGateMin: number = 1;
  public waterLevelMin: number = 1;
  public VelocityMin: number = 1;
  public flowRateMin: number = 1;
  public rainfallMin: number = 1;
  public lockUnlockMin: number = 1;

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }
  public update = (array: number[]) => {
    this.values = array;
    this.flapGateMin = array[0];
    this.waterLevelMin = array[1];
    this.VelocityMin = array[2];
    this.flowRateMin = array[3];
    this.rainfallMin = array[4];
    this.lockUnlockMin = array[5];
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
    this.flapGateMin = SimUtils.randomRange(0, 50);
    this.waterLevelMin = SimUtils.randomRange(0, 50);
    this.VelocityMin = SimUtils.randomRange(0, 50);
    this.flowRateMin = SimUtils.randomRange(0, 50);
    this.rainfallMin = SimUtils.randomRange(0, 50);
    this.lockUnlockMin = SimUtils.randomRange(0, 50);
    this.update([this.flapGateMin, this.waterLevelMin, this.VelocityMin, this.flowRateMin, this.rainfallMin, this.lockUnlockMin]);
  };
}
