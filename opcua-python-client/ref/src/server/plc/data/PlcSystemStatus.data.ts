import { PlcDataObject } from './PlcDataObject';
import { SimUtils } from './sim.utils';

export class PlcSystemStatus extends PlcDataObject {
  public sysRun: number = 0; // 1..3
  public sysMode: number = 0; // 1..4
  public sysMotor1: number = 0; // 1..3
  public sysMotor2: number = 0; // 1..3
  public sysPhase: number = 0; // 1..2
  public sysPressure: number = 0; // 1..2
  public sysHydraulic: number = 0; // 1..2
  public sysUpstream: number = 0; // 1..3
  public sysDownstream: number = 0; // 1..3

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }

  public update = (array: number[]) => {
    this.values = array;
    this.sysRun = array[0];
    this.sysMode = array[1];
    this.sysMotor1 = array[2];
    this.sysMotor2 = array[3];
    this.sysPhase = array[4];
    this.sysPressure = array[5];
    this.sysHydraulic = array[6];
    this.sysUpstream = array[7];
    this.sysDownstream = array[8];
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
    this.sysRun = SimUtils.incrementFromTo(1, 3, this.sysRun);
    this.sysMode = SimUtils.incrementFromTo(1, 4, this.sysMode);
    this.sysMotor1 = SimUtils.incrementFromTo(1, 3, this.sysMotor1);
    this.sysMotor2 = SimUtils.incrementFromTo(1, 3, this.sysMotor2);
    this.sysPhase = SimUtils.incrementFromTo(1, 2, this.sysPhase);
    this.sysPressure = SimUtils.incrementFromTo(1, 2, this.sysPressure);
    this.sysHydraulic = SimUtils.incrementFromTo(1, 2, this.sysHydraulic);
    this.sysUpstream = SimUtils.incrementFromTo(1, 3, this.sysUpstream);
    this.sysDownstream = SimUtils.incrementFromTo(1, 3, this.sysDownstream);
    this.update([this.sysRun, this.sysMode, this.sysMotor1, this.sysMotor2, this.sysPhase, this.sysPressure, this.sysHydraulic, this.sysUpstream, this.sysDownstream]);
  };
}
