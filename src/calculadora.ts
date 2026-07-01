class MaquinaCalcular {
  private _fator1: number;
  private _fator2: number;

  constructor(v1: number, v2: number) {
    this._fator1 = v1;
    this._fator2 = v2;
  }

  public adicao(): number {
    return this._fator1 + this._fator2;
  }

  public subtracao(): number {
    return this._fator1 - this._fator2;
  }

  public produto(): number {
    return this._fator1 * this._fator2;
  }

  public quociente(): number {
    return this._fator1 / this._fator2;
  }
}

let maquina: MaquinaCalcular = new MaquinaCalcular(8, 1);

console.log("Soma:", maquina.adicao());
console.log("Subtração:", maquina.subtracao());
console.log("Multiplicação:", maquina.produto());
console.log("Divisão:", maquina.quociente());