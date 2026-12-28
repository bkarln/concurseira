const assert = require("assert");
const fs = require("fs");
const path = require("path");
const P = require("../js/progresso.js");

const municipios = JSON.parse(fs.readFileSync(path.join(__dirname, "../js/municipios.json"), "utf8"));
const habilidades = [
  "pt-comando", "pt-interpretacao", "rl-proposicao", "rl-porcentagem",
  "inf-seguranca", "inf-arquivo", "dc-art37", "dc-concurso",
  "da-ato", "da-licitacao", "et-dever", "et-presente"
];

function perfilBase() {
  const habilidadesProg = {};
  habilidades.forEach((id) => {
    habilidadesProg[id] = { acertos: 0, erros: 0, vistas: 0, loop: false };
  });
  habilidadesProg["pt-comando"] = { acertos: 3, erros: 1, vistas: 4, loop: true };
  return {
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
      esfera: ["municipal"],
      familia: ["prefeitura"],
      orgao: "Jandira",
      cargo: "",
      banca: ["Vunesp"],
      materia: ["portugues"],
      tipo: ["concurso"],
      modo: "licao"
    },
    progresso: {
      habilidades: habilidadesProg,
      erros: ["pt-comando-1"],
      ofensiva: 2,
      ultimaLicao: "2026-12-28",
      licoes: 2
    }
  };
}

const opcoes = { municipios, habilidades };

const exportado = P.montarExportacao(perfilBase(), new Date("2026-12-28T23:00:00.000Z"));
assert.strictEqual(exportado.aplicativo, "Concurseira");
assert.strictEqual(exportado.nome, "Ana");
assert.strictEqual(exportado.regiao.municipioId, 3525003);
assert.deepStrictEqual(exportado.filtros.familia, ["prefeitura"]);
assert.strictEqual(exportado.progresso.ofensiva, 2);
assert.strictEqual(exportado.progresso.habilidades["pt-comando"].acertos, 3);

const lido = P.lerTexto(JSON.stringify(exportado), opcoes);
assert.ok(lido.ok, lido.erro);
assert.strictEqual(lido.perfil.nome, "Ana");
assert.strictEqual(lido.perfil.progresso.licoes, 2);
assert.strictEqual(lido.perfil.primeiraLicao, false);

assert.ok(!P.lerTexto("não é json", opcoes).ok);
assert.ok(!P.lerTexto("[]", opcoes).ok);
assert.ok(!P.lerTexto(JSON.stringify({ nome: "Ana" }), opcoes).ok);
assert.ok(!P.lerTexto(JSON.stringify(Object.assign({}, exportado, { aplicativo: "OutroApp" })), opcoes).ok);
assert.ok(!P.lerTexto(JSON.stringify(Object.assign({}, exportado, { nome: "" })), opcoes).ok);
assert.ok(!P.lerTexto(JSON.stringify(Object.assign({}, exportado, { progresso: { ofensiva: 1 } })), opcoes).ok);
assert.ok(!P.lerTexto(JSON.stringify(Object.assign({}, exportado, {
  regiao: Object.assign({}, exportado.regiao, { municipioId: 1 })
})), opcoes).ok);

const comScript = P.lerTexto(JSON.stringify(Object.assign({}, exportado, {
  nome: "<script>alert(1)</script>"
})), opcoes);
assert.ok(comScript.ok, "nome com marcação continua sendo texto");
assert.strictEqual(comScript.perfil.nome, "<script>alert(1)</script>");

const poluido = JSON.parse('{"aplicativo":"Concurseira","versao":1,"nome":"Ana","regiao":{"uf":"SP","municipioId":3525003,"recorte":"interior","verNacionais":true,"verOutrasCidades":false,"escolaridade":["medio"]},"filtros":{"esfera":[],"familia":[],"orgao":"","cargo":"","banca":[],"materia":[],"tipo":[],"modo":"licao"},"progresso":{"habilidades":{"pt-comando":{"acertos":1,"erros":0,"vistas":1,"loop":true}},"erros":[],"ofensiva":1,"ultimaLicao":"2026-12-28","licoes":1},"__proto__":{"poluido":true}}');
const lidoPoluido = P.validar(poluido, opcoes);
assert.ok(lidoPoluido.ok, lidoPoluido.erro);
assert.strictEqual(Object.prototype.poluido, undefined);
assert.strictEqual(lidoPoluido.perfil.poluido, undefined);

assert.ok(!P.montarExportacao({ nome: "Ana" }));

console.log("ok", { aplicativo: exportado.aplicativo, municipio: exportado.regiao.municipioId });
