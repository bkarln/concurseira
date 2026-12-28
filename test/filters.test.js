const assert = require("assert");
const F = require("../js/filters.js");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const sandbox = { window: {}, console };
sandbox.window.CONCURSEIRA_DATA = null;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/data.js"), "utf8").replace("window.CONCURSEIRA_DATA", "CONCURSEIRA_DATA"), sandbox);
sandbox.window.CONCURSEIRA_DATA = sandbox.CONCURSEIRA_DATA;
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/questoes.js"), "utf8"), sandbox);
const DATA = sandbox.window.CONCURSEIRA_DATA;

const jandira = {
  uf: "SP",
  municipioId: 3525003,
  recorte: "interior",
  verNacionais: true,
  verOutrasCidades: false,
  escolaridade: ["medio"]
};

const capital = Object.assign({}, jandira, { municipioId: 3550308, recorte: "capital" });

function visiveis(regiao, filtros) {
  return DATA.concursos.filter((c) => F.passaFiltros(c, regiao, filtros || { escolaridade: regiao.escolaridade }));
}

const emJandira = visiveis(jandira);
assert.ok(emJandira.some((c) => c.id === "jandira-1"), "Jandira deve ver o próprio concurso");
assert.ok(emJandira.some((c) => c.id === "pm-sp"), "Jandira deve ver concurso estadual");
assert.ok(emJandira.some((c) => c.id === "bacen"), "nacionais ligados por padrão");
assert.ok(!emJandira.some((c) => c.id === "receita"), "Receita pede superior e não entra no filtro só de médio");
assert.ok(!emJandira.some((c) => c.id === "osasco-3"), "outra cidade não entra sem ampliar o raio");

const comOutras = visiveis(Object.assign({}, jandira, { verOutrasCidades: true }));
assert.ok(comOutras.some((c) => c.id === "osasco-3"), "outras cidades libera Osasco");
assert.ok(comOutras.some((c) => c.id === "camara-osasco"), "câmara de outra cidade entra com o raio ampliado");
assert.ok(comOutras.some((c) => c.id === "sertprev"), "autarquia entra com o raio ampliado");

const soCapital = visiveis(capital);
assert.ok(soCapital.some((c) => c.id === "gcm-sp"), "capital vê o concurso municipal da própria capital");
assert.ok(!soCapital.some((c) => c.id === "jandira-1"), "capital sem outras cidades não vê concurso de interior");
assert.ok(soCapital.some((c) => c.id === "pm-sp"), "estadual continua na capital");
assert.ok(soCapital.some((c) => c.id === "tjsp-escrevente"), "concurso estadual de tribunal continua visível na capital");

const semNacional = visiveis(Object.assign({}, jandira, { verNacionais: false }));
assert.ok(!semNacional.some((c) => c.abrangencia === "nacional"), "desligar nacionais esconde Receita");

const soCamara = visiveis(Object.assign({}, jandira, { verOutrasCidades: true }), {
  familia: ["camara"],
  escolaridade: ["medio"]
});
assert.ok(soCamara.length >= 1 && soCamara.every((c) => c.familia === "camara"), "família câmara filtra por E");

const bancaEFamilia = visiveis(Object.assign({}, jandira, { verOutrasCidades: true }), {
  familia: ["prefeitura"],
  banca: ["IBAM"],
  escolaridade: ["medio"]
});
assert.ok(bancaEFamilia.every((c) => c.familia === "prefeitura" && c.banca === "IBAM"));

assert.ok(DATA.questoes.length >= 40, "banco original precisa cobrir a trilha");
DATA.questoes.forEach((q) => {
  assert.strictEqual(q.origem, "original", q.id);
  assert.ok(q.explicacao && q.explicacao.texto && q.explicacao.revisadoPor, q.id);
  assert.ok(q.comando && q.enunciado && q.bancaEstilo, q.id);
  if (q.formato === "certo_errado") assert.ok(q.gabarito === "Certo" || q.gabarito === "Errado", q.id);
  else assert.ok(Number.isInteger(q.gabarito) && q.alternativas[q.gabarito], q.id);
});

const formatos = new Set(DATA.questoes.map((q) => q.formato));
assert.ok(formatos.has("certo_errado") && formatos.has("multipla"));

DATA.concursos.forEach((c) => {
  assert.ok(c.banca && c.editalUrl && c.conferidoEm, c.id);
});

const soTribunal = visiveis(jandira, { familia: ["tribunal"], escolaridade: ["medio"] });
assert.ok(soTribunal.some((c) => c.id === "tjsp-escrevente"), "família tribunal entra no filtro");
assert.ok(soTribunal.every((c) => c.familia === "tribunal"), "família tribunal filtra por E");

const soConcurso = visiveis(jandira, { tipo: ["concurso"], escolaridade: ["medio"] });
assert.ok(soConcurso.length >= 1 && soConcurso.every((c) => c.tipo === "concurso"), "tipo concurso filtra o catálogo");
const soProcesso = visiveis(jandira, { tipo: ["processo_seletivo"], escolaridade: ["medio"] });
assert.strictEqual(soProcesso.length, 0, "processo seletivo some quando o catálogo não tem esse tipo");

const hoje = "2026-12-28";
assert.strictEqual(
  F.situacaoExibida({ situacao: "inscricao_aberta", prazoFim: "2026-12-27" }, hoje),
  "confira_edital",
  "prazo vencido troca inscrição aberta por confira o edital"
);
assert.strictEqual(
  F.situacaoExibida({ situacao: "inscricao_aberta", prazoFim: "2026-12-28" }, hoje),
  "inscricao_aberta",
  "prazo no próprio dia ainda conta como inscrição aberta"
);
assert.strictEqual(
  F.situacaoExibida({ situacao: "inscricao_aberta" }, hoje),
  "inscricao_aberta",
  "sem prazoFim a situação gravada permanece"
);
assert.strictEqual(
  F.situacaoExibida({ situacao: "em_andamento", prazoFim: "2026-12-01" }, hoje),
  "em_andamento",
  "situação diferente de inscrição aberta não muda pelo prazo"
);
DATA.concursos.forEach((c) => {
  if (!c.prazoFim) {
    assert.strictEqual(F.situacaoExibida(c, hoje), c.situacao, c.id + " sem prazoFim mantém a situação gravada");
  }
});

const tjsp = DATA.concursos.find((c) => c.id === "tjsp-escrevente");
assert.ok(F.avisoRecorteEstadual(tjsp, "capital"), "capital recebe aviso do estadual de interior");
assert.strictEqual(F.avisoRecorteEstadual(tjsp, "interior"), "", "interior não recebe aviso do estadual de interior");
assert.ok(soCapital.some((c) => c.id === "tjsp-escrevente"), "estadual de interior continua visível na capital");

assert.ok(F.questaoNoRecorte({ materia: "portugues", escolaridade: "geral" }, { escolaridade: ["fundamental"] }), "escolaridade geral vale para qualquer marca");
assert.ok(!F.questaoNoRecorte({ materia: "portugues", escolaridade: "superior" }, { escolaridade: ["medio"] }), "escolaridade diferente continua de fora");

console.log("ok", {
  concursos: DATA.concursos.length,
  questoes: DATA.questoes.length,
  jandira: emJandira.length
});
