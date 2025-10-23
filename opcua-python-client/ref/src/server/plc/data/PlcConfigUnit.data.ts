import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcConfigUnit extends PlcDataObject {
  public flapGateUnit: number = 1;
  public waterLevelUnit: number = 1;
  public VelocityUnit: number = 1;
  public flowRateUnit: number = 1;
  public rainfallUnit: number = 1;
  public lockUnlockUnit: number = 1;

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }
  public update = (array: number[]) => {
    this.values = array;
    this.flapGateUnit = array[0];
    this.waterLevelUnit = array[1];
    this.VelocityUnit = array[2];
    this.flowRateUnit = array[3];
    this.rainfallUnit = array[4];
    this.lockUnlockUnit = array[5];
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
    // this.flapGateUnit = SimUtils.incrementFromTo(1, 2, this.flapGateUnit);
    // this.waterLevelUnit = SimUtils.incrementFromTo(1, 2, this.waterLevelUnit);
    // this.VelocityUnit = SimUtils.incrementFromTo(1, 2, this.VelocityUnit);
    // this.flowRateUnit = SimUtils.incrementFromTo(1, 2, this.flowRateUnit);
    // this.rainfallUnit = SimUtils.incrementFromTo(1, 2, this.rainfallUnit);
    // this.lockUnlockUnit = SimUtils.incrementFromTo(1, 2, this.lockUnlockUnit);
    this.flapGateUnit = SimUtils.randomRange(1, 2);
    this.waterLevelUnit = SimUtils.randomRange(1, 2);
    this.VelocityUnit = SimUtils.randomRange(1, 2);
    this.flowRateUnit = SimUtils.randomRange(1, 2);
    this.rainfallUnit = SimUtils.randomRange(1, 2);
    this.lockUnlockUnit = SimUtils.randomRange(1, 2);
    this.update([this.flapGateUnit, this.waterLevelUnit, this.VelocityUnit, this.flowRateUnit, this.rainfallUnit, this.lockUnlockUnit]);
  };
}
