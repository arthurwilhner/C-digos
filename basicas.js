/**
 * Representa a mochila do jogador, com um limite de espaço.
 */
export class Mochila {
    _ferramentas;
    _limite;
    constructor() { 
        this._ferramentas = [];
        this._limite = 4;
    }
    guarda(ferramenta) {
        if (this._ferramentas.length >= this._limite) {
            console.log("Sua mochila está cheia! Você não pode carregar mais nada.");
            return false;
        }
        this._ferramentas.push(ferramenta);
        return true;
    }
    pega(nomeFerramenta) {
        return this._ferramentas.find(f => f.nome === nomeFerramenta);
    }
    tem(nomeFerramenta) {
        return this._ferramentas.some(f => f.nome === nomeFerramenta);
    }
    inventario() { 
        if (this._ferramentas.length === 0) {
            return "A mochila está vazia.";
        }
        return this._ferramentas.map(obj => obj.nome).join(", "); 
    }
}

/**
 * Classe base para todas as ferramentas do jogo.
 */
export class Ferramenta {
    _nome;
    constructor(nome) {
        this._nome = nome;
    }
    get nome() { return this._nome; }
    usar() { return true; }
}

/**
 * Classe base para todos os objetos fixos nas salas.
 */
export class Objeto {
    _nome;
    _descricaoAntesAcao;
    _descricaoDepoisAcao;
    _acaoOk;
    constructor(nome, descAntes, descDepois) {
        this._nome = nome;
        this._descricaoAntesAcao = descAntes;
        this._descricaoDepoisAcao = descDepois;
        this._acaoOk = false;
    }
    get nome() { return this._nome; }
    get acaoOk() { return this._acaoOk; }
    set acaoOk(value) { this._acaoOk = value; }
    get descricao() {
        return !this._acaoOk ? this._descricaoAntesAcao : this._descricaoDepoisAcao;
    }
    usar(ferramenta) {
        return false;
    }
}

/**
 * Modela uma sala no mapa do jogo, com suporte para escuridão.
 */
export class Sala {
    _nome;
    _objetos;
    _ferramentas;
    _portas;
    _engine;
    _escura;
    _iluminada;

    constructor(nome, engine) {
        this._nome = nome;
        this._engine = engine;
        this._objetos = new Map();
        this._ferramentas = new Map();
        this._portas = new Map();
        this._escura = false;
        this._iluminada = false;
    }
    get nome() { return this._nome; }
    get objetos() { return this._objetos; }
    get ferramentas() { return this._ferramentas; }
    get portas() { return this._portas; }
    get engine() { return this._engine; }
    get escura() { return this._escura; }
    set escura(valor) { this._escura = valor; }
    get iluminada() { return this._iluminada; }
    
    iluminar() {
        this._iluminada = true;
    }

    textoDescricao() {
        if (this._escura && !this._iluminada) {
            return `Você está no ${this.nome}\nA sala está completamente escura. Você não consegue ver nada.\nPortas: ${[...this._portas.keys()].join(', ')}\n`;
        }

        let descricao = `Você está no ${this.nome}\n`;
        if (this._objetos.size === 0) {
            descricao += "Não há objetos na sala\n";
        } else {
            let descObjetos = [...this._objetos.values()].map(obj => `${obj.nome}: ${obj.descricao}`).join('\n');
            descricao += `Objetos:\n${descObjetos}\n`;
        }
        if (this._ferramentas.size === 0) {
            descricao += "Não há ferramentas na sala\n";
        } else {
            descricao += `Ferramentas: ${[...this._ferramentas.keys()].join(', ')}\n`;
        }
        descricao += `Portas: ${[...this._portas.keys()].join(', ')}\n`;
        return descricao;
    }

    pega(nomeFerramenta) {
        if (this._escura && !this._iluminada) {
            console.log("Está escuro demais para encontrar qualquer coisa.");
            return false;
        }
        const ferramenta = this._ferramentas.get(nomeFerramenta);
        if (ferramenta) {
            if (this._engine.mochila.guarda(ferramenta)) {
                this._ferramentas.delete(nomeFerramenta);
                return true;
            }
            return false;
        }
        return false;
    }

    sai(nomePorta) {
        this._iluminada = false;
        return this._portas.get(nomePorta);
    }
    
    usa(nomeFerramenta, nomeObjeto) {
        if (this._escura && !this._iluminada) {
            console.log("Está escuro demais para usar qualquer coisa. Tente usar uma lanterna.");
            return false;
        }
        const ferramenta = this._engine.mochila.pega(nomeFerramenta);
        const objeto = this._objetos.get(nomeObjeto);

        if (!ferramenta) {
            console.log(`Você não tem a ferramenta "${nomeFerramenta}".`);
            return false;
        }
        if (!objeto) {
            console.log(`Não há o objeto "${nomeObjeto}" nesta sala.`);
            return false;
        }

        return objeto.usar(ferramenta);
    }
}

/**
 * Classe principal que controla o fluxo do jogo.
 */
export class Engine {
    _mochila;
    _salaCorrente;
    _fim;
    constructor() {
        this._mochila = new Mochila();
        this._salaCorrente = null;
        this._fim = false;
    }
    get mochila() { return this._mochila; }
    get salaCorrente() { return this._salaCorrente; }
    set salaCorrente(sala) { this._salaCorrente = sala; }
    get fim() { return this._fim; }
    indicaFimDeJogo() { this._fim = true; }
    criaCenario() {}
    joga() {}
}