import promptSync from 'prompt-sync';
import { Engine, Sala, Objeto } from './basicas.js';
import { Lanterna, PeDeCabra, ChaveDeSeguranca, CartaoAcesso } from './ferramentasJogo.js';
import { PainelDeEnergia, PortaDeGrade } from './objetosJogo.js';
import { SalaDeControle, CorredorPrincipal } from './salasJogo.js';

export class FugaLaboratorio extends Engine {
    criaCenario() {
        // Cenário Reduzido para a Fase 01
        const dormitorio = new Sala('Dormitorio', this);
        const corredor = new CorredorPrincipal('Corredor_Principal', this);
        const oficina = new Sala('Oficina', this);
        const salaDeControle = new SalaDeControle('Sala_de_Controle', this);

        // Criar Ferramentas necessárias para as 4 salas
        const lanternaA = new Lanterna('lanterna_a');
        const lanternaB = new Lanterna('lanterna_b');
        const peDeCabra = new PeDeCabra();
        const chaveGrade = new ChaveDeSeguranca();
        const cartaoCofre = new CartaoAcesso();

        // Criar Objetos necessários para as 4 salas
        const armario = new Objeto('armario', 'Um armário de metal simples.', 'Um armário de metal simples.');
        const caixaDeFerramentas = new Objeto('caixa_ferramentas', 'Uma caixa de ferramentas padrão.', 'Uma caixa de ferramentas padrão.');
        const mesa = new Objeto('mesa', 'Uma mesa de metal com papéis espalhados.', 'Uma mesa de metal com papéis espalhados.');
        const painelEnergia = new PainelDeEnergia();
        const portaGrade = new PortaDeGrade();
        
        // Distribuir Itens nas Salas
        dormitorio.objetos.set('armario', armario);
        dormitorio.ferramentas.set('lanterna_a', lanternaA);
        dormitorio.ferramentas.set('lanterna_b', lanternaB);
        corredor.objetos.set('porta_grade', portaGrade);
        oficina.objetos.set('caixa_ferramentas', caixaDeFerramentas);
        oficina.ferramentas.set('pe_de_cabra', peDeCabra);
        salaDeControle.objetos.set('mesa', mesa);
        salaDeControle.objetos.set('painel_energia', painelEnergia);
        salaDeControle.ferramentas.set('cartao_acesso', cartaoCofre);
        salaDeControle.ferramentas.set('chave_grade', chaveGrade);

        // Conectar as Salas (Portas)
        dormitorio.portas.set('corredor_principal', corredor);
        corredor.portas.set('dormitorio', dormitorio);
        corredor.portas.set('oficina', oficina);
        corredor.portas.set('sala_de_controle', salaDeControle);
        oficina.portas.set('corredor_principal', corredor);
        salaDeControle.portas.set('corredor_principal', corredor);
        
        // Definir Sala Inicial
        this.salaCorrente = dormitorio;
    }
    
    joga() {
        this.criaCenario();
        console.log("\nSeguindo a orientação da Fase 01, essa é o jogo parcialmente desenvolvido");
        console.log("Sua mochila tem 4 espaços para ferramentas.");
        console.log("Use o comando 'inventario' para checar seus itens a qualquer momento.");

        const prompt = promptSync({sigint: true});
        
        while (!this.fim) {
            console.log("------------------------------------------");
            console.log(this.salaCorrente.textoDescricao());
            
            const acao = prompt("O que você deseja fazer? ").toLowerCase();
            const tokens = acao.split(" ");
            
            switch (tokens[0]) {
                case "fim":
                    this.indicaFimDeJogo();
                    break;
                case "pega":
                    if (tokens.length > 1 && this.salaCorrente.pega(tokens[1])) {
                        console.log(`Ok! "${tokens[1]}" guardado!`);
                    }
                    break;
                case "inventario":
                    console.log(`Inventário: ${this.mochila.inventario()}`);
                    break;
                case "usa":
                    if (tokens.length > 1) {
                        this.salaCorrente.usa(tokens[1], tokens[2]);
                    } else {
                        console.log("Comando 'usa' incompleto. Tente: usa <ferramenta> <objeto>");
                    }
                    break;
                case "sai":
                    if (tokens.length > 1) {
                        const novaSala = this.salaCorrente.sai(tokens[1]);
                        if (novaSala) {
                            this.salaCorrente = novaSala;
                        }
                    } else {
                        console.log("Comando 'sai' incompleto. Tente: sai <sala>");
                    }
                    break;
                default:
                    console.log("Comando desconhecido.");
                    break;
            }
        }
        console.log("Jogo encerrado!");
    }
}