import { Sala } from "./basicas.js";
import { PeDeCabra, Lanterna } from "./ferramentasJogo.js";

// Corredor que bloqueia o acesso à Oficina se a grade estiver fechada
export class CorredorPrincipal extends Sala {
    constructor(nome, engine) {
        super(nome, engine);
    }

    sai(nomePorta) {
        // Lógica especial para a porta da Oficina
        if (nomePorta.toLowerCase() === 'oficina') {
            const grade = this.objetos.get('porta_grade');
            if (grade && !grade.acaoOk) {
                console.log("A porta de grade para a oficina está trancada.");
                return null; // Impede o movimento
            }
        }
        return super.sai(nomePorta);
    }
}

// Sala que contém a lógica para a condição de derrota e escuridão
export class SalaDeControle extends Sala {
    constructor(nome, engine) {
        super(nome, engine);
        this.escura = true;
    }

    usa(nomeFerramenta, nomeObjeto) {
        const ferramenta = this.engine.mochila.pega(nomeFerramenta);

        if (ferramenta instanceof Lanterna) {
            if (ferramenta.usar()) {
                this.iluminar();
                return true;
            }
            return false;
        }
        
        if (this.escura && !this.iluminada) {
            console.log("Está escuro demais para usar qualquer coisa. Tente usar uma lanterna.");
            return false;
        }

        const objeto = this.objetos.get(nomeObjeto);
        if (!ferramenta || !objeto) {
            return super.usa(nomeFerramenta, nomeObjeto);
        }
        
        if (objeto.nome === 'painel_energia' && !(ferramenta instanceof PeDeCabra)) {
            console.log("!!! BOOM !!! Ao usar a ferramenta errada, você causa uma sobrecarga no gerador. Tudo explode.");
            this.engine.indicaFimDeJogo();
            return true;
        }
        
        const sucesso = super.usa(nomeFerramenta, nomeObjeto);

        if (sucesso && objeto.nome === 'painel_energia') {
            console.log("Final da versão parcial do Jogo, obrigado por jogar");
            this.engine.indicaFimDeJogo();
            return true;
        }
        
        return sucesso;
    }
}