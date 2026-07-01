import leitorTeclado from "prompt-sync";
import { Conta, Cliente, Banco } from "./banco";

let capturarStr = leitorTeclado();
let sistema: Banco = new Banco();
sistema.popularBanco();

let acao: string = '';

do {
    console.log('\nBem-vindo! Escolha uma opção:');
    console.log('Contas:');
    console.log('01 - Inserir       02 - Consultar  03 - Sacar');
    console.log('04 - Depositar     05 - Excluir  06 - Transferir');
    console.log('07 - Totalizações  08 - Realizar ordem bancária');
    console.log('09 - Transferir Titularidade  10 - Contas sem clientes');
    console.log('Clientes:');
    console.log('20 - Inserir    21 - Consultar   22 - Associar ');
    console.log('23 - Total aplicado por cliente  24 - Listar contas');
    console.log('0 - Sair');
    acao = capturarStr("Opção: ");
    
    switch (acao) {
        case "01":
            rotinaNovaConta();
            break;
        case "02":
            rotinaBuscaConta();
            break;
        case "03":
            rotinaRetirada();
            break;
        case "04":
            rotinaAporte();
            break;
        case "05":
            rotinaApagarConta();
            break;
        case "06":
            rotinaEnvioValores();
            break;
        case "07":
            rotinaEstatisticas();
            break;
        case "08":
            rotinaMultiplaTransferencia();
            break;
        case "09":
            rotinaTrocaDono();
            break;
        case "10":
            rotinaContasVazias();
            break;
        case "20":
            rotinaNovoCliente();
            break;
        case "21":
            rotinaBuscaCliente();
            break;
        case "22":
            rotinaVincular();
            break;
        case "23":
            rotinaSomaGeralCliente();
            break;
        case "24":
            rotinaMostraContasCliente();
            break;            
        case "0":
            console.log("Saindo...");
            break;
        default:
            console.log("Opção inválida!");
    }
    capturarStr("Operação finalizada. Pressione <Enter> para continuar.");
} while (acao != "0");

console.log("Aplicação encerrada.");

function rotinaNovaConta(): void {
    console.log("\nCadastrar conta:");
    let cod: string = capturarStr('Digite o número da conta: ');
    let montanteInicial: number = parseFloat(capturarStr('Digite o saldo inicial da conta: '));
    let c: Conta = new Conta(cod, montanteInicial);
    sistema.adicionarConta(c);
    console.log("Conta cadastrada com sucesso!");
}

function rotinaRetirada(): void {
    console.log("\nSaque:");
    let cod: string = capturarStr('Digite o número da conta: ');
    let quantia: number = parseFloat(capturarStr('Digite o valor do saque: '));
    sistema.sacarValor(cod, quantia);
    console.log("Saque realizado.");
    imprimirResumo(cod);
}

function rotinaAporte(): void {
    console.log("\nDepósito:");
    let cod: string = capturarStr('Digite o número da conta: ');
    let quantia: number = parseFloat(capturarStr('Digite o valor do depósito: '));
    sistema.depositarValor(cod, quantia);
    console.log("Depósito realizado.");
    imprimirResumo(cod);
}

function rotinaEnvioValores(): void {
    console.log("\nTransferência:");
    let codOrigem: string = capturarStr('Digite o número da conta de origem: ');
    let codDestino: string = capturarStr('Digite o número da conta de destino: ');
    let quantia: number = parseFloat(capturarStr('Digite o valor da transferência: '));
    sistema.transferirValores(codOrigem, codDestino, quantia);
    console.log("Transferência realizada.");
    console.log("\nExtrato da conta de origem:");
    imprimirResumo(codOrigem);
    console.log("\nExtrato da conta de destino:");
    imprimirResumo(codDestino);
}

function rotinaBuscaConta(): void {
    console.log("\nConsultar conta:");
    let cod: string = capturarStr('Digite o número da conta: ');
    imprimirResumo(cod);
}

function imprimirResumo(cod: string): void {
    const c = sistema.buscarConta(cod);
    if (c) {
        const proprietario = c.dono;
        console.log("\n=== Extrato da Conta ===");
        console.log(`ID: ${c.chaveId}`);
        console.log(`Número da conta: ${c.codigo}`);
        console.log(`Saldo: ${c.montanteAtual}`);
        if (proprietario) {
            console.log("\n=== Dados do Cliente ===");
            console.log(`ID: ${proprietario.chaveId}`);
            console.log(`Nome: ${proprietario.razaoSocial}`);
            console.log(`CPF: ${proprietario.documento}`);
        } else {
            console.log("Cliente: Não associado.");
        }
        console.log("=========================\n");
    } else {
        console.log("Conta não encontrada para exibir extrato.");
    }
}

function rotinaApagarConta(): void {
    console.log("\nExcluir conta:");
    let cod: string = capturarStr('Digite o número da conta: ');
    sistema.removerConta(cod);
    console.log("Conta excluída com sucesso.");
}

function rotinaEstatisticas(): void {
    console.log("\nTotalizações:");
    console.log(`Quantidade de contas: ${sistema.contarRegistros()}`);
    console.log(`Total depositado no banco: ${sistema.somarGeral()}`);
    console.log(`Média de saldo das contas: ${sistema.mediaGeral()}`);
}

function rotinaNovoCliente(): void {
    console.log("\nCadastrar cliente:");
    let razao: string = capturarStr('Digite o nome do cliente: ');
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    let nasc: Date = new Date(capturarStr('Digite a data de nascimento (AAAA-MM-DD): '));
    let cl: Cliente = new Cliente(razao, doc, nasc);
    sistema.adicionarCliente(cl);
    console.log("Cliente cadastrado com sucesso");
}

function rotinaBuscaCliente(): void {
    console.log("\nConsultar cliente:");
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    let cl = sistema.buscarCliente(doc);
    if (cl) {
        console.log(`Cliente encontrado: ID ${cl.chaveId}, Nome: ${cl.razaoSocial}, CPF: ${cl.documento}`);
    } else {
        console.log("Cliente não encontrado.");
    }
}

function rotinaVincular(): void {
    console.log("\nAssociar conta a cliente:");
    let cod: string = capturarStr('Digite o número da conta: ');
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    sistema.vincular(cod, doc);
    console.log("Conta associada ao cliente com sucesso");
}

function rotinaSomaGeralCliente(): void {
    console.log("\nTotalizar saldo por cliente:");
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    let acumulado = sistema.somarSaldos(doc);
    console.log("Total: " + acumulado);
}

function rotinaMultiplaTransferencia() {
    console.log("\nRealizar ordem bancária");
    let codOrigem: string = capturarStr('Digite o número da conta de origem: ');
    let quantia: number = Number(capturarStr('Valor a ser transferido para cada conta: '));
    let arrayDestinos: string[] = capturarStr('Digite os números das contas separadas por espaço: ').split(" ");
    
    sistema.executarLote(codOrigem, arrayDestinos, quantia);
    console.log(arrayDestinos);

    console.log("\nConta de origem");
    imprimirResumo(codOrigem);
    console.log("\nContas de destino");
    for (let codDestino of arrayDestinos) {
        imprimirResumo(codDestino);
    }
    console.log("Ordem bancária realizada com sucesso.");
}

function rotinaTrocaDono() {
    console.log("\nTransferir titularidade de conta");
    let cod: string = capturarStr('Digite o número da conta: ');
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    sistema.mudarDono(cod, doc);
    imprimirResumo(cod);
    console.log("Transferência de titularidade realizada com sucesso");    
}

function rotinaContasVazias() {
    console.log("\nListar contas sem clientes");
    let listaVazias: Conta[] = sistema.filtrarSemDono();

    for (let c of listaVazias) {
        imprimirResumo(c.codigo);
    }
}

function rotinaMostraContasCliente() {
    let doc: string = capturarStr('Digite o CPF do cliente: ');
    let listagem: Conta[] = sistema.filtrarPorDono(doc);
    for (let c of listagem) {
        imprimirResumo(c.codigo);
    }
}