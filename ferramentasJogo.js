import { Ferramenta } from './basicas.js';

// Ferramenta com número limitado de usos (bateria/energia)
export class Lanterna extends Ferramenta {
    _usos;
    constructor(nome = 'lanterna') {
        super(nome);
        this._usos = 2;
    }
    usar() {
        if (this._usos > 0) {
            this._usos--;
            console.log(`A lanterna ilumina a sala. Usos restantes: ${this._usos}`);
            return true;
        } else {
            console.log("A bateria da lanterna acabou!");
            return false;
        }
    }
}

// Ferramenta padrão
export class PeDeCabra extends Ferramenta {
    constructor() {
        super('pe_de_cabra');
    }
}

// Ferramenta descartável de uso único
export class ChaveDeSeguranca extends Ferramenta {
    _usado;
    constructor() {
        super('chave_grade');
        this._usado = false;
    }
    usar() {
        if (!this._usado) {
            this._usado = true;
            return true;
        }
        return false;
    }
}

// Ferramenta padrão
export class CartaoAcesso extends Ferramenta {
    constructor() {
        super('cartao_acesso');
    }
}