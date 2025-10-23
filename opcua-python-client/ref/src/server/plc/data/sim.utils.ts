export class SimUtils {
  public static incrementFromTo = (start: number, end: number, current: number) => {
    current += 1;
    current = current > end ? start : current;
    return current;
  };

  public static randomRange = (min: number, max: number) => {
    return min + Math.round(Math.random() * (max - min));
  };
}
