var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ansi-regex/index.js
var require_ansi_regex = __commonJS({
  "node_modules/ansi-regex/index.js"(exports2, module2) {
    "use strict";
    module2.exports = (options) => {
      options = Object.assign({
        onlyFirst: false
      }, options);
      const pattern = [
        "[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)",
        "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"
      ].join("|");
      return new RegExp(pattern, options.onlyFirst ? void 0 : "g");
    };
  }
});

// node_modules/strip-ansi/index.js
var require_strip_ansi = __commonJS({
  "node_modules/strip-ansi/index.js"(exports2, module2) {
    "use strict";
    var ansiRegex = require_ansi_regex();
    var stripAnsi = (string) => typeof string === "string" ? string.replace(ansiRegex(), "") : string;
    module2.exports = stripAnsi;
    module2.exports.default = stripAnsi;
  }
});

// node_modules/prompt-sync/index.js
var require_prompt_sync = __commonJS({
  "node_modules/prompt-sync/index.js"(exports2, module2) {
    "use strict";
    var fs = require("fs");
    var stripAnsi = require_strip_ansi();
    var term = 13;
    function create(config) {
      config = config || {};
      var sigint = config.sigint;
      var eot = config.eot;
      var autocomplete = config.autocomplete = config.autocomplete || function() {
        return [];
      };
      var history = config.history;
      prompt.history = history || { save: function() {
      } };
      prompt.hide = function(ask) {
        return prompt(ask, { echo: "" });
      };
      return prompt;
      function prompt(ask, value, opts) {
        var insert = 0, savedinsert = 0, res, i, savedstr;
        opts = opts || {};
        if (Object(ask) === ask) {
          opts = ask;
          ask = opts.ask;
        } else if (Object(value) === value) {
          opts = value;
          value = opts.value;
        }
        ask = ask || "";
        var echo = opts.echo;
        var masked = "echo" in opts;
        autocomplete = opts.autocomplete || autocomplete;
        var fd = process.platform === "win32" ? process.stdin.fd : fs.openSync("/dev/tty", "rs");
        var wasRaw = process.stdin.isRaw;
        if (!wasRaw) {
          process.stdin.setRawMode && process.stdin.setRawMode(true);
        }
        var buf = Buffer.alloc(3);
        var str = "", character, read;
        savedstr = "";
        if (ask) {
          process.stdout.write(ask);
        }
        var cycle = 0;
        var prevComplete;
        while (true) {
          read = fs.readSync(fd, buf, 0, 3);
          if (read > 1) {
            switch (buf.toString()) {
              case "\x1B[A":
                if (masked) break;
                if (!history) break;
                if (history.atStart()) break;
                if (history.atEnd()) {
                  savedstr = str;
                  savedinsert = insert;
                }
                str = history.prev();
                insert = str.length;
                process.stdout.write("\x1B[2K\x1B[0G" + ask + str);
                break;
              case "\x1B[B":
                if (masked) break;
                if (!history) break;
                if (history.pastEnd()) break;
                if (history.atPenultimate()) {
                  str = savedstr;
                  insert = savedinsert;
                  history.next();
                } else {
                  str = history.next();
                  insert = str.length;
                }
                process.stdout.write("\x1B[2K\x1B[0G" + ask + str + "\x1B[" + (insert + ask.length + 1) + "G");
                break;
              case "\x1B[D":
                if (masked) break;
                var before = insert;
                insert = --insert < 0 ? 0 : insert;
                if (before - insert)
                  process.stdout.write("\x1B[1D");
                break;
              case "\x1B[C":
                if (masked) break;
                insert = ++insert > str.length ? str.length : insert;
                process.stdout.write("\x1B[" + (insert + ask.length + 1) + "G");
                break;
              default:
                if (buf.toString()) {
                  str = str + buf.toString();
                  str = str.replace(/\0/g, "");
                  insert = str.length;
                  promptPrint(masked, ask, echo, str, insert);
                  process.stdout.write("\x1B[" + (insert + ask.length + 1) + "G");
                  buf = Buffer.alloc(3);
                }
            }
            continue;
          }
          character = buf[read - 1];
          if (character == 3) {
            process.stdout.write("^C\n");
            fs.closeSync(fd);
            if (sigint) process.exit(130);
            process.stdin.setRawMode && process.stdin.setRawMode(wasRaw);
            return null;
          }
          if (character == 4) {
            if (str.length == 0 && eot) {
              process.stdout.write("exit\n");
              process.exit(0);
            }
          }
          if (character == term) {
            fs.closeSync(fd);
            if (!history) break;
            if (!masked && str.length) history.push(str);
            history.reset();
            break;
          }
          if (character == 9) {
            res = autocomplete(str);
            if (str == res[0]) {
              res = autocomplete("");
            } else {
              prevComplete = res.length;
            }
            if (res.length == 0) {
              process.stdout.write("	");
              continue;
            }
            var item = res[cycle++] || res[cycle = 0, cycle++];
            if (item) {
              process.stdout.write("\r\x1B[K" + ask + item);
              str = item;
              insert = item.length;
            }
          }
          if (character == 127 || process.platform == "win32" && character == 8) {
            if (!insert) continue;
            str = str.slice(0, insert - 1) + str.slice(insert);
            insert--;
            process.stdout.write("\x1B[2D");
          } else {
            if (character < 32 || character > 126)
              continue;
            str = str.slice(0, insert) + String.fromCharCode(character) + str.slice(insert);
            insert++;
          }
          ;
          promptPrint(masked, ask, echo, str, insert);
        }
        process.stdout.write("\n");
        process.stdin.setRawMode && process.stdin.setRawMode(wasRaw);
        return str || value || "";
      }
      ;
      function promptPrint(masked, ask, echo, str, insert) {
        if (masked) {
          process.stdout.write("\x1B[2K\x1B[0G" + ask + Array(str.length + 1).join(echo));
        } else {
          process.stdout.write("\x1B[s");
          if (insert == str.length) {
            process.stdout.write("\x1B[2K\x1B[0G" + ask + str);
          } else {
            if (ask) {
              process.stdout.write("\x1B[2K\x1B[0G" + ask + str);
            } else {
              process.stdout.write("\x1B[2K\x1B[0G" + str + "\x1B[" + (str.length - insert) + "D");
            }
          }
          var askLength = stripAnsi(ask).length;
          process.stdout.write(`\x1B[${askLength + 1 + (echo == "" ? 0 : insert)}G`);
        }
      }
    }
    module2.exports = create;
  }
});

// fugaLaboratorio.js
var import_prompt_sync = __toESM(require_prompt_sync());

// basicas.js
var Mochila = class {
  _ferramentas;
  _limite;
  constructor() {
    this._ferramentas = [];
    this._limite = 4;
  }
  guarda(ferramenta) {
    if (this._ferramentas.length >= this._limite) {
      console.log("Sua mochila est\xE1 cheia! Voc\xEA n\xE3o pode carregar mais nada.");
      return false;
    }
    this._ferramentas.push(ferramenta);
    return true;
  }
  pega(nomeFerramenta) {
    return this._ferramentas.find((f) => f.nome === nomeFerramenta);
  }
  tem(nomeFerramenta) {
    return this._ferramentas.some((f) => f.nome === nomeFerramenta);
  }
  inventario() {
    if (this._ferramentas.length === 0) {
      return "A mochila est\xE1 vazia.";
    }
    return this._ferramentas.map((obj) => obj.nome).join(", ");
  }
};
var Ferramenta = class {
  _nome;
  constructor(nome) {
    this._nome = nome;
  }
  get nome() {
    return this._nome;
  }
  usar() {
    return true;
  }
};
var Objeto = class {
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
  get nome() {
    return this._nome;
  }
  get acaoOk() {
    return this._acaoOk;
  }
  set acaoOk(value) {
    this._acaoOk = value;
  }
  get descricao() {
    return !this._acaoOk ? this._descricaoAntesAcao : this._descricaoDepoisAcao;
  }
  usar(ferramenta) {
    return false;
  }
};
var Sala = class {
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
    this._objetos = /* @__PURE__ */ new Map();
    this._ferramentas = /* @__PURE__ */ new Map();
    this._portas = /* @__PURE__ */ new Map();
    this._escura = false;
    this._iluminada = false;
  }
  get nome() {
    return this._nome;
  }
  get objetos() {
    return this._objetos;
  }
  get ferramentas() {
    return this._ferramentas;
  }
  get portas() {
    return this._portas;
  }
  get engine() {
    return this._engine;
  }
  get escura() {
    return this._escura;
  }
  set escura(valor) {
    this._escura = valor;
  }
  get iluminada() {
    return this._iluminada;
  }
  iluminar() {
    this._iluminada = true;
  }
  textoDescricao() {
    if (this._escura && !this._iluminada) {
      return `Voc\xEA est\xE1 no ${this.nome}
A sala est\xE1 completamente escura. Voc\xEA n\xE3o consegue ver nada.
Portas: ${[...this._portas.keys()].join(", ")}
`;
    }
    let descricao = `Voc\xEA est\xE1 no ${this.nome}
`;
    if (this._objetos.size === 0) {
      descricao += "N\xE3o h\xE1 objetos na sala\n";
    } else {
      let descObjetos = [...this._objetos.values()].map((obj) => `${obj.nome}: ${obj.descricao}`).join("\n");
      descricao += `Objetos:
${descObjetos}
`;
    }
    if (this._ferramentas.size === 0) {
      descricao += "N\xE3o h\xE1 ferramentas na sala\n";
    } else {
      descricao += `Ferramentas: ${[...this._ferramentas.keys()].join(", ")}
`;
    }
    descricao += `Portas: ${[...this._portas.keys()].join(", ")}
`;
    return descricao;
  }
  pega(nomeFerramenta) {
    if (this._escura && !this._iluminada) {
      console.log("Est\xE1 escuro demais para encontrar qualquer coisa.");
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
      console.log("Est\xE1 escuro demais para usar qualquer coisa. Tente usar uma lanterna.");
      return false;
    }
    const ferramenta = this._engine.mochila.pega(nomeFerramenta);
    const objeto = this._objetos.get(nomeObjeto);
    if (!ferramenta) {
      console.log(`Voc\xEA n\xE3o tem a ferramenta "${nomeFerramenta}".`);
      return false;
    }
    if (!objeto) {
      console.log(`N\xE3o h\xE1 o objeto "${nomeObjeto}" nesta sala.`);
      return false;
    }
    return objeto.usar(ferramenta);
  }
};
var Engine = class {
  _mochila;
  _salaCorrente;
  _fim;
  constructor() {
    this._mochila = new Mochila();
    this._salaCorrente = null;
    this._fim = false;
  }
  get mochila() {
    return this._mochila;
  }
  get salaCorrente() {
    return this._salaCorrente;
  }
  set salaCorrente(sala) {
    this._salaCorrente = sala;
  }
  get fim() {
    return this._fim;
  }
  indicaFimDeJogo() {
    this._fim = true;
  }
  criaCenario() {
  }
  joga() {
  }
};

// ferramentasJogo.js
var Lanterna = class extends Ferramenta {
  _usos;
  constructor(nome = "lanterna") {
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
};
var PeDeCabra = class extends Ferramenta {
  constructor() {
    super("pe_de_cabra");
  }
};
var ChaveDeSeguranca = class extends Ferramenta {
  _usado;
  constructor() {
    super("chave_grade");
    this._usado = false;
  }
  usar() {
    if (!this._usado) {
      this._usado = true;
      return true;
    }
    return false;
  }
};
var CartaoAcesso = class extends Ferramenta {
  constructor() {
    super("cartao_acesso");
  }
};

// objetosJogo.js
var PainelDeEnergia = class extends Objeto {
  constructor() {
    super("painel_energia", "O painel est\xE1 desligado, emitindo fa\xEDscas.", "O painel de energia agora est\xE1 ligado. As luzes se acenderam.");
  }
  usar(ferramenta) {
    if (ferramenta instanceof PeDeCabra) {
      this.acaoOk = true;
      return true;
    }
    return false;
  }
};
var PortaDeGrade = class extends Objeto {
  constructor() {
    super("porta_grade", "Uma grade de metal trancada bloqueia o caminho.", "A grade est\xE1 aberta.");
  }
  usar(ferramenta) {
    if (ferramenta instanceof ChaveDeSeguranca && ferramenta.usar()) {
      this.acaoOk = true;
      return true;
    }
    return false;
  }
};

// salasJogo.js
var CorredorPrincipal = class extends Sala {
  constructor(nome, engine) {
    super(nome, engine);
  }
  sai(nomePorta) {
    if (nomePorta.toLowerCase() === "oficina") {
      const grade = this.objetos.get("porta_grade");
      if (grade && !grade.acaoOk) {
        console.log("A porta de grade para a oficina est\xE1 trancada.");
        return null;
      }
    }
    return super.sai(nomePorta);
  }
};
var SalaDeControle = class extends Sala {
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
      console.log("Est\xE1 escuro demais para usar qualquer coisa. Tente usar uma lanterna.");
      return false;
    }
    const objeto = this.objetos.get(nomeObjeto);
    if (!ferramenta || !objeto) {
      return super.usa(nomeFerramenta, nomeObjeto);
    }
    if (objeto.nome === "painel_energia" && !(ferramenta instanceof PeDeCabra)) {
      console.log("!!! BOOM !!! Ao usar a ferramenta errada, voc\xEA causa uma sobrecarga no gerador. Tudo explode.");
      this.engine.indicaFimDeJogo();
      return true;
    }
    const sucesso = super.usa(nomeFerramenta, nomeObjeto);
    if (sucesso && objeto.nome === "painel_energia") {
      console.log("Final da vers\xE3o parcial do Jogo, obrigado por jogar");
      this.engine.indicaFimDeJogo();
      return true;
    }
    return sucesso;
  }
};

// fugaLaboratorio.js
var FugaLaboratorio = class extends Engine {
  criaCenario() {
    const dormitorio = new Sala("Dormitorio", this);
    const corredor = new CorredorPrincipal("Corredor_Principal", this);
    const oficina = new Sala("Oficina", this);
    const salaDeControle = new SalaDeControle("Sala_de_Controle", this);
    const lanternaA = new Lanterna("lanterna_a");
    const lanternaB = new Lanterna("lanterna_b");
    const peDeCabra = new PeDeCabra();
    const chaveGrade = new ChaveDeSeguranca();
    const cartaoCofre = new CartaoAcesso();
    const armario = new Objeto("armario", "Um arm\xE1rio de metal simples.", "Um arm\xE1rio de metal simples.");
    const caixaDeFerramentas = new Objeto("caixa_ferramentas", "Uma caixa de ferramentas padr\xE3o.", "Uma caixa de ferramentas padr\xE3o.");
    const mesa = new Objeto("mesa", "Uma mesa de metal com pap\xE9is espalhados.", "Uma mesa de metal com pap\xE9is espalhados.");
    const painelEnergia = new PainelDeEnergia();
    const portaGrade = new PortaDeGrade();
    dormitorio.objetos.set("armario", armario);
    dormitorio.ferramentas.set("lanterna_a", lanternaA);
    dormitorio.ferramentas.set("lanterna_b", lanternaB);
    corredor.objetos.set("porta_grade", portaGrade);
    oficina.objetos.set("caixa_ferramentas", caixaDeFerramentas);
    oficina.ferramentas.set("pe_de_cabra", peDeCabra);
    salaDeControle.objetos.set("mesa", mesa);
    salaDeControle.objetos.set("painel_energia", painelEnergia);
    salaDeControle.ferramentas.set("cartao_acesso", cartaoCofre);
    salaDeControle.ferramentas.set("chave_grade", chaveGrade);
    dormitorio.portas.set("corredor_principal", corredor);
    corredor.portas.set("dormitorio", dormitorio);
    corredor.portas.set("oficina", oficina);
    corredor.portas.set("sala_de_controle", salaDeControle);
    oficina.portas.set("corredor_principal", corredor);
    salaDeControle.portas.set("corredor_principal", corredor);
    this.salaCorrente = dormitorio;
  }
  joga() {
    this.criaCenario();
    console.log("\nSeguindo a orienta\xE7\xE3o da Fase 01, essa \xE9 o jogo parcialmente desenvolvido");
    console.log("Sua mochila tem 4 espa\xE7os para ferramentas.");
    console.log("Use o comando 'inventario' para checar seus itens a qualquer momento.");
    const prompt = (0, import_prompt_sync.default)({ sigint: true });
    while (!this.fim) {
      console.log("------------------------------------------");
      console.log(this.salaCorrente.textoDescricao());
      const acao = prompt("O que voc\xEA deseja fazer? ").toLowerCase();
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
          console.log(`Invent\xE1rio: ${this.mochila.inventario()}`);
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
};

// index.js
console.log("Iniciando 'Fuga do Laborat\xF3rio Subterr\xE2neo'...");
var jogo = new FugaLaboratorio();
jogo.joga();
