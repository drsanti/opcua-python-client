export abstract class PlcDataObject {
  public values: number[] = [];
  public abstract update: (array: number[]) => void;

  protected simEnabled: boolean = true;
  protected timer?: any;

  public abstract simulate: (enabled: boolean) => void;
  protected abstract sim: () => void;
}
