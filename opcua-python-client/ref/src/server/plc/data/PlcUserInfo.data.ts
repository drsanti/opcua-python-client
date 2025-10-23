import colors from 'colors';
import { SimUtils } from './sim.utils';
import { PlcDataObject } from './PlcDataObject';
colors.enable();

enum UserType {
  /* 0 */ Unknown,
  /* 1 */ Admin,
  /* 2 */ Manager1,
  /* 3 */ Manager2,
  /* 4 */ Operator1,
  /* 5 */ Operator2,
}
enum UserMode {
  /* 0 */ Unknown,
  /* 1 */ Manual,
  /* 2 */ Auto,
  /* 3 */ Remote,
}

export class PlcUserInfo extends PlcDataObject {
  public userType: UserType = UserType.Unknown;
  public userMode: UserMode = UserMode.Unknown;
  public userGate: number = 0;

  constructor(simEnabled: boolean) {
    super();
    this.simEnabled = simEnabled;
    this.simulate(this.simEnabled);
  }

  public update = (array: number[]) => {
    this.values = array;
    this.userType = array[0];
    this.userMode = array[1];
    this.userGate = array[2];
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
    this.userType = SimUtils.incrementFromTo(1, 5, this.userType);
    this.userMode = SimUtils.incrementFromTo(1, 3, this.userMode);
    this.userGate = SimUtils.incrementFromTo(1, 10, this.userGate);
    this.update([this.userType, this.userMode, this.userGate]);
    // console.log(this.userType, this.userMode, this.userGate);
  };
}
