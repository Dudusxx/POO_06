class Tempo {
  private _horas: number;
  private _minutos: number;
  private _segundos: number;

  constructor(h: number, m: number, s: number) {
    this._horas = h;
    this._minutos = m;
    this._segundos = s;
  }

  get horas(): number {
    return this._horas;
  }

  get minutos(): number {
    return this._minutos;
  }

  get segundos(): number {
    return this._segundos;
  }

  public formatarRelogio(): string {
    let fmtH = String(this.horas).padStart(2, "0");
    let fmtM = String(this.minutos).padStart(2, "0");
    let fmtS = String(this.segundos).padStart(2, "0");

    return `${fmtH}h:${fmtM}m:${fmtS}s`;
  }
}

let relogio: Tempo = new Tempo(7, 5, 9);
console.log(relogio.formatarRelogio());