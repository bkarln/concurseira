const assert = require("assert");
const C = require("../js/conta.js");
const P = require("../js/progresso.js");

assert.strictEqual(C.chaveLocal("81dfa9e0-3f1a-455f-b095-34221e2bedfa"), "concurseira-v1:81dfa9e0-3f1a-455f-b095-34221e2bedfa");
assert.strictEqual(C.chaveLocal(""), null);
assert.strictEqual(C.chaveLocal(null), null);

assert.ok(C.emailValido("ana@email.com"));
assert.ok(!C.emailValido("ana"));
assert.ok(!C.emailValido(""));
assert.ok(C.senhaValida("abcdef"));
assert.ok(!C.senhaValida("123"));

assert.strictEqual(
  C.mensagemAuth({ code: "email_not_confirmed", message: "Email not confirmed" }, "entrar"),
  "Confirme o e-mail antes de entrar. Abra a mensagem que enviamos."
);
assert.strictEqual(
  C.mensagemAuth({ message: "Invalid login credentials" }, "entrar"),
  "E-mail ou senha incorretos."
);
assert.strictEqual(
  C.mensagemAuth({ message: "Failed to fetch" }, "entrar"),
  "Não foi possível falar com o servidor de contas. Confira a conexão e tente de novo."
);
assert.ok(C.ehFalhaDeRede({ name: "TypeError", message: "Failed to fetch" }));

const remoto = P.montarExportacao({
  nome: "Ana",
  regiao: {
    uf: "SP",
    municipioId: 3525003,
    recorte: "interior",
    verNacionais: true,
    verOutrasCidades: false,
    escolaridade: ["medio"]
  },
  filtros: {
    esfera: [],
    familia: [],
    orgao: "",
    cargo: "",
    banca: [],
    materia: [],
    tipo: [],
    modo: "licao"
  },
  progresso: {
    habilidades: { "pt-comando": { acertos: 1, erros: 0, vistas: 1, loop: true } },
    erros: [],
    ofensiva: 1,
    ultimaLicao: "2026-12-28",
    licoes: 1
  }
});
const lido = C.lerNuvem(remoto, { habilidades: ["pt-comando"] }, P);
assert.ok(lido.ok, lido.erro);
assert.strictEqual(lido.perfil.nome, "Ana");
assert.strictEqual(C.lerNuvem(null, {}, P).perfil, null);
assert.ok(!C.lerNuvem({ nome: "Ana" }, {}, P).ok);

console.log("ok", { chave: C.chaveLocal("abc"), remoto: lido.perfil.nome });
