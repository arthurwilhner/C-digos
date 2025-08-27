import { Objeto } from './basicas.js';
import { PeDeCabra, ChaveDeSeguranca, CartaoAcesso } from './ferramentasJogo.js';

// Painel que só pode ser ativado com a ferramenta correta
export class PainelDeEnergia extends Objeto {
    constructor() {
        super('painel_energia', 'O painel está desligado, emitindo faíscas.', 'O painel de energia agora está ligado. As luzes se acenderam.');
    }
    usar(ferramenta) {
        if (ferramenta instanceof PeDeCabra) {
            this.acaoOk = true;
            return true;
        }
        return false; 
    }
}

// Porta que só pode ser aberta com a ferramenta correta
export class PortaDeGrade extends Objeto {
    constructor() {
        super('porta_grade', 'Uma grade de metal trancada bloqueia o caminho.', 'A grade está aberta.');
    }
    usar(ferramenta) {
        if (ferramenta instanceof ChaveDeSeguranca && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}
