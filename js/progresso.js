(function (root) {
  const APLICATIVO = "Concurseira";
  const VERSAO = 1;
  const TAMANHO_MAX = 1000000;
  const RECORTES = ["capital", "interior", "ambos"];
  const ESCOLARIDADES = ["fundamental", "medio", "tecnico", "superior"];
  const ESFERAS = ["federal", "estadual", "municipal", "distrital"];
  const FAMILIAS = [
    "prefeitura", "camara", "autarquia", "administrativo", "educacao", "policia",
    "fiscal", "bancario", "tribunal", "saude", "legislativo", "conselho"
  ];
  const TIPOS = ["concurso", "processo_seletivo"];
  const MODOS = ["licao", "revisao", "simulado", "assunto"];
  const MATERIAS = ["portugues", "raciocinio", "informatica", "constitucional", "administrativo", "etica"];

  function falha(erro) {
    return { ok: false, erro: erro };
  }

  function ehObjeto(valor) {
    return valor !== null && typeof valor === "object" && !Array.isArray(valor);
  }

  function textoCurto(valor, max) {
    if (typeof valor !== "string") return null;
    const limpo = valor.trim();
    if (!limpo || limpo.length > max) return null;
    return limpo;
  }

  function listaDeTextos(valor, permitidos, maxItens, maxTam) {
    if (valor == null) return [];
    if (!Array.isArray(valor) || valor.length > maxItens) return null;
    const saida = [];
    for (let i = 0; i < valor.length; i += 1) {
      if (typeof valor[i] !== "string") return null;
      const item = valor[i].trim();
      if (!item || item.length > maxTam) return null;
      if (permitidos && permitidos.indexOf(item) === -1) return null;
      if (saida.indexOf(item) === -1) saida.push(item);
    }
    return saida;
  }

  function numeroNaoNegativo(valor) {
    return typeof valor === "number" && Number.isFinite(valor) && valor >= 0 && Math.floor(valor) === valor;
  }

  function copiarRegiao(regiao) {
    if (!ehObjeto(regiao)) return null;
    const municipioId = Number(regiao.municipioId);
    if (!Number.isInteger(municipioId) || municipioId <= 0) return null;
    if (RECORTES.indexOf(regiao.recorte) === -1) return null;
    const escolaridade = listaDeTextos(regiao.escolaridade, ESCOLARIDADES, 4, 20);
    if (!escolaridade || !escolaridade.length) return null;
    if (regiao.uf != null && regiao.uf !== "SP") return null;
    return {
      uf: "SP",
      municipioId: municipioId,
      recorte: regiao.recorte,
      verNacionais: regiao.verNacionais !== false,
      verOutrasCidades: !!regiao.verOutrasCidades,
      escolaridade: escolaridade
    };
  }

  function copiarFiltros(filtros) {
    if (!ehObjeto(filtros)) return null;
    const esfera = listaDeTextos(filtros.esfera, ESFERAS, 4, 20);
    const familia = listaDeTextos(filtros.familia, FAMILIAS, 12, 20);
    const banca = listaDeTextos(filtros.banca, null, 40, 80);
    const materia = listaDeTextos(filtros.materia, MATERIAS, 6, 20);
    const tipo = listaDeTextos(filtros.tipo, TIPOS, 2, 20);
    if (!esfera || !familia || !banca || !materia || !tipo) return null;
    const orgao = filtros.orgao == null ? "" : filtros.orgao;
    const cargo = filtros.cargo == null ? "" : filtros.cargo;
    if (typeof orgao !== "string" || typeof cargo !== "string") return null;
    if (orgao.length > 80 || cargo.length > 80) return null;
    const modo = filtros.modo == null ? "licao" : filtros.modo;
    if (MODOS.indexOf(modo) === -1) return null;
    return {
      esfera: esfera,
      familia: familia,
      orgao: orgao,
      cargo: cargo,
      banca: banca,
      materia: materia,
      tipo: tipo,
      modo: modo
    };
  }

  function copiarHabilidade(item) {
    if (!ehObjeto(item)) return null;
    if (!numeroNaoNegativo(item.acertos) || !numeroNaoNegativo(item.erros) || !numeroNaoNegativo(item.vistas)) return null;
    if (item.loop != null && typeof item.loop !== "boolean") return null;
    return {
      acertos: item.acertos,
      erros: item.erros,
      vistas: item.vistas,
      loop: !!item.loop
    };
  }

  function copiarProgresso(progresso, habilidadesIds) {
    if (!ehObjeto(progresso) || !ehObjeto(progresso.habilidades)) return null;
    if (!Array.isArray(progresso.erros) || progresso.erros.length > 500) return null;
    if (!numeroNaoNegativo(progresso.ofensiva) || !numeroNaoNegativo(progresso.licoes)) return null;
    if (progresso.ultimaLicao != null && (typeof progresso.ultimaLicao !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(progresso.ultimaLicao))) {
      return null;
    }
    const erros = [];
    for (let i = 0; i < progresso.erros.length; i += 1) {
      if (typeof progresso.erros[i] !== "string") return null;
      const id = progresso.erros[i].trim();
      if (!id || id.length > 80) return null;
      if (erros.indexOf(id) === -1) erros.push(id);
    }
    const habilidades = {};
    const ids = habilidadesIds && habilidadesIds.length ? habilidadesIds : Object.keys(progresso.habilidades);
    for (let i = 0; i < ids.length; i += 1) {
      const id = ids[i];
      if (typeof id !== "string" || !id || id.length > 80) return null;
      if (progresso.habilidades[id] == null) {
        habilidades[id] = { acertos: 0, erros: 0, vistas: 0, loop: false };
        continue;
      }
      const copiada = copiarHabilidade(progresso.habilidades[id]);
      if (!copiada) return null;
      habilidades[id] = copiada;
    }
    return {
      habilidades: habilidades,
      erros: erros,
      ofensiva: progresso.ofensiva,
      ultimaLicao: progresso.ultimaLicao || null,
      licoes: progresso.licoes
    };
  }

  function montarExportacao(perfil, agora) {
    if (!ehObjeto(perfil)) return null;
    const nome = textoCurto(perfil.nome, 40);
    const regiao = copiarRegiao(perfil.regiao);
    const filtros = copiarFiltros(perfil.filtros || {});
    const progresso = copiarProgresso(perfil.progresso, null);
    if (!nome || !regiao || !filtros || !progresso) return null;
    return {
      aplicativo: APLICATIVO,
      versao: VERSAO,
      exportadoEm: (agora instanceof Date ? agora : new Date()).toISOString(),
      nome: nome,
      regiao: regiao,
      filtros: filtros,
      progresso: progresso
    };
  }

  function lerTexto(texto, opcoes) {
    const opts = opcoes || {};
    if (typeof texto !== "string") return falha("Este arquivo não tem a estrutura da Concurseira.");
    if (texto.length > TAMANHO_MAX) return falha("Este arquivo é grande demais para ser um progresso da Concurseira.");
    let dados;
    try {
      dados = JSON.parse(texto);
    } catch (e) {
      return falha("Este arquivo não é um JSON da Concurseira.");
    }
    return validar(dados, opts);
  }

  function validar(dados, opcoes) {
    const opts = opcoes || {};
    if (!ehObjeto(dados)) return falha("Este arquivo não tem a estrutura da Concurseira.");
    if (dados.aplicativo !== APLICATIVO) return falha("Este arquivo não tem a estrutura da Concurseira.");
    if (dados.versao != null && dados.versao !== VERSAO) return falha("Este arquivo não tem a estrutura da Concurseira.");
    const nome = textoCurto(dados.nome, 40);
    const regiao = copiarRegiao(dados.regiao);
    const filtros = copiarFiltros(dados.filtros);
    const progresso = copiarProgresso(dados.progresso, opts.habilidades || null);
    if (!nome || !regiao || !filtros || !progresso) {
      return falha("Este arquivo não tem a estrutura da Concurseira.");
    }
    if (opts.municipios && opts.municipios.length) {
      const existe = opts.municipios.some(function (m) { return Number(m.id) === Number(regiao.municipioId); });
      if (!existe) return falha("Este arquivo não tem a estrutura da Concurseira.");
    }
    return {
      ok: true,
      perfil: {
        nome: nome,
        regiao: regiao,
        filtros: filtros,
        progresso: progresso,
        primeiraLicao: !(progresso.licoes > 0)
      }
    };
  }

  const api = {
    APLICATIVO: APLICATIVO,
    VERSAO: VERSAO,
    TAMANHO_MAX: TAMANHO_MAX,
    montarExportacao: montarExportacao,
    lerTexto: lerTexto,
    validar: validar
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ConcurseiraProgresso = api;
})(typeof window !== "undefined" ? window : globalThis);
