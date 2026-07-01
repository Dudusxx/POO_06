class Conta {
  private _idUnico: number;
  private _codigoConta: string;
  private _montante: number;
  private _dono!: Cliente;
  private _dataCriacao: Date;

  constructor(cod: string, valorInicial: number) {
    this._idUnico = 0;
    this._codigoConta = cod;
    this._montante = valorInicial;
    this._dataCriacao = new Date();
  }

  retirar(quantia: number): void {
    this._montante = this._montante - quantia;
  }

  inserir(quantia: number): void {
    this._montante = this._montante + quantia;
  }

  get montanteAtual(): number {
    return this._montante;
  }

  passarValor(alvo: Conta, quantia: number): void {
    this.retirar(quantia);
    alvo.inserir(quantia);
  }

  get codigo(): string {
    return this._codigoConta;
  }

  set chaveId(novoId: number) {
    this._idUnico = novoId;
  }

  get chaveId(): number {
    return this._idUnico;
  }

  get dono(): Cliente {
    return this._dono;
  }

  set dono(novoDono: Cliente) {
    if (novoDono) {
      this._dono = novoDono;
    }
  }
}

class Cliente {
  private _chaveId: number;
  private _razaoSocial: string;
  private _documento: string;
  private _nascimento: Date;
  private _listaDeContas: Conta[];

  constructor(nomeCompleto: string, doc: string, dataNasc: Date) {
    this._chaveId = 0;
    this._razaoSocial = nomeCompleto;
    this._documento = doc;
    this._nascimento = dataNasc;
    this._listaDeContas = [];
  }

  set chaveId(novoId: number) {
    this._chaveId = novoId;
  }

  get chaveId(): number {
    return this._chaveId;
  }

  get documento(): string {
    return this._documento;
  }

  get razaoSocial(): string {
    return this._razaoSocial;
  }

  get listaDeContas(): Conta[] {
    return this._listaDeContas;
  }
}

class Banco {
  private _acervoContas: Conta[];
  private _acervoClientes: Cliente[];
  private _seqCliente: number;
  private _seqConta: number;

  constructor() {
    this._acervoContas = [];
    this._acervoClientes = [];
    this._seqCliente = 1;
    this._seqConta = 1;
  }

  adicionarConta(c: Conta) {
    c.chaveId = this._seqConta++;

    if (!this.buscarConta(c.codigo)) {
      this._acervoContas.push(c);
    }
  }

  buscarConta(cod: string): Conta | undefined {
    let encontrada: Conta | undefined;

    for (let c of this._acervoContas) {
      if (c.codigo == cod) {
        encontrada = c;
        break;
      }
    }

    return encontrada;
  }

  private buscarIndiceConta(cod: string): number {
    let pos: number = -1;

    for (let idx = 0; idx < this._acervoContas.length; idx++) {
      if (this._acervoContas[idx].codigo == cod) {
        pos = idx;
        break;
      }
    }

    return pos;
  }

  removerConta(cod: string): void {
    let pos: number = this.buscarIndiceConta(cod);

    if (pos != -1) {
      let c = this.buscarConta(cod);
      if (c && c.dono) {
        return;
      }

      this._acervoContas.splice(pos, 1);
    }
  }

  modificar(c: Conta): void {
    let existente: Conta | undefined = this.buscarConta(c.codigo);

    if (existente) {
      let pos = this.buscarIndiceConta(c.codigo);
      this._acervoContas[pos] = c;
    }
  }

  adicionarCliente(cl: Cliente): void {
    cl.chaveId = this._seqCliente++;

    if (!this.buscarCliente(cl.documento)) {
      this._acervoClientes.push(cl);
    }
  }

  buscarCliente(doc: string): Cliente | undefined {
    let encontrado: Cliente | undefined;

    for (let cl of this._acervoClientes) {
      if (cl.documento == doc) {
        encontrado = cl;
        break;
      }
    }
    return encontrado;
  }

  removerCliente(doc: string) {
    let pos = this._acervoClientes.findIndex((cl) => cl.documento == doc);

    if (pos >= 0 && this._acervoClientes[pos].listaDeContas.length == 0) {
      this._acervoClientes.splice(pos, 1);
    }
  }

  sacarValor(cod: string, quantia: number): void {
    let c = this.buscarConta(cod);

    if (c) {
      c.retirar(quantia);
    }
  }

  depositarValor(cod: string, quantia: number): void {
    let c = this.buscarConta(cod);

    if (c) {
      c.inserir(quantia);
    }
  }

  transferirValores(codOrigem: string, codDestino: string, quantia: number): void {
    let origem = this.buscarConta(codOrigem);
    let destino = this.buscarConta(codDestino);

    if (origem && destino) {
      origem.passarValor(destino, quantia);
    }
  }

  vincular(cod: string, doc: string): void {
    let c = this.buscarConta(cod);
    let cl = this.buscarCliente(doc);

    if (
      c &&
      cl &&
      !this.verificarVinculo(cl.documento, c.codigo)
    ) {
      c.dono = cl;
      cl.listaDeContas.push(c);
    }
  }

  verificarVinculo(doc: string, cod: string): boolean {
    let c = this.buscarConta(cod);
    let cl = this.buscarCliente(doc);

    if (!c && !cl) {
      return false;
    }

    if (!c || c.dono == null) {
      return false;
    }

    if (c.dono.documento == cl?.documento) {
      return true;
    }

    if (cl) {
      for (let vinculada of cl.listaDeContas) {
        if (vinculada.codigo == c.codigo) {
          return true;
        }
      }
    }

    return false;
  }

  encontrarContaViaDoc(doc: string): Conta | undefined {
    let achada: Conta | undefined;

    for (let c of this._acervoContas) {
      if (c.dono && c.dono.documento == doc) {
        achada = c;
        break;
      }
    }

    return achada;
  }

  filtrarSemDono(): Conta[] {
    let vazias: Conta[] = [];

    for (let c of this._acervoContas) {
      if (!c.dono) {
        vazias.push(c);
      }
    }

    return vazias;
  }

  filtrarPorDono(doc: string): Conta[] {
    let cl = this.buscarCliente(doc);
    let ret: Conta[] = [];

    if (cl) {
      ret = cl.listaDeContas;
    }
    return ret;
  }

  somarSaldos(doc: string): number {
    let cl = this.buscarCliente(doc);
    let acumulado: number = 0;
    if (cl) {
      for (let c of cl.listaDeContas) {
        acumulado += c.montanteAtual;
      }
    }

    return acumulado;
  }

  contarRegistros(): number {
    return this._acervoContas.length;
  }

  somarGeral(): number {
    let acumulado: number = 0;

    for (let c of this._acervoContas) {
      acumulado += c.montanteAtual;
    }
    return acumulado;
  }

  mediaGeral(): number {
    return this.somarGeral() / this.contarRegistros();
  }

  executarLote(
    codOrigem: string,
    listaDestinos: string[],
    quantia: number
  ): void {
    let origem = this.buscarConta(codOrigem);

    if (!origem) {
      return;
    }

    for (let codDestino of listaDestinos) {
      let destino = this.buscarConta(codDestino);

      if (destino) {
        origem.retirar(quantia);
        destino.inserir(quantia);
      }
    }
  }

  mudarDono(cod: string, doc: string): void {
    let c = this.buscarConta(cod);
    let cl = this.buscarCliente(doc);

    if (!c && !cl) {
      return;
    }

    if (cl && c && this.verificarVinculo(cl.documento, c.codigo)) {
      return;
    }

    if (c && cl) {
      this.vincular(c.codigo, cl.documento);
    }
  }

  popularBanco() {
    let c1: Conta = new Conta("111-1", 300);
    let c2: Conta = new Conta("222-2", 0);
    let c3: Conta = new Conta("333-3", 0);
    let c4: Conta = new Conta("444-4", 0);

    this.adicionarConta(c1);
    this.adicionarConta(c2);
    this.adicionarConta(c3);
    this.adicionarConta(c4);

    let cl1: Cliente = new Cliente("Ely", "825", new Date(1979, 6, 29));
    let cl2: Cliente = new Cliente("Nicolas", "999", new Date(2004, 4, 24));

    this.adicionarCliente(cl1);
    this.adicionarCliente(cl2);

    this.vincular("111-1", "825");
    this.vincular("222-2", "999");
    this.vincular("333-3", "825");
  }
}

export { Conta, Cliente, Banco };