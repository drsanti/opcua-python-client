import { QNetBoolean, QNetDouble } from '../types/QNetDataTypes';

interface QNetSimCounterOptions {
  value?: QNetDouble;
  step?: QNetDouble;
  period?: QNetDouble;
}

export class QNetSimCounter {
  private value: QNetDouble;
  private step: QNetDouble;
  private period: QNetDouble;

  constructor(private opts: QNetSimCounterOptions) {
    this.step = this.opts.step ?? 1;
    this.value = this.opts.value ?? 0;
    this.period = this.opts.period ?? 500;
    this.start();
  }

  private interval!: any;
  private running = false;

  public setStep = (s: QNetDouble) => (this.step = s);
  public setValue = (c: QNetDouble) => (this.value = c);
  public getStep = () => this.step;
  public getValue = () => this.value;
  public getPeriod = () => this.period;
  public enable = (en: QNetBoolean) => (en ? this.start() : this.stop());
  public isRunning = () => this.running;
  public setPeriod = (p: QNetDouble) => {
    this.period = p < 50 ? 50 : p;
    this.stop();
    this.start();
  };
  public stop = () => {
    this.running = false;
    clearInterval(this.interval);
  };
  public start = () => {
    this.running = true;
    this.interval = setInterval(() => {
      this.value += this.step;
    }, this.period);
  };
}
