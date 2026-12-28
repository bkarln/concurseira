(function (root) {
  const CAPITAL_SP = 3550308;

  function isCapitalMunicipio(municipioId) {
    return Number(municipioId) === CAPITAL_SP;
  }

  function concursoVisivel(concurso, regiao) {
    if (!regiao || !regiao.municipioId) return false;
    const uf = regiao.uf || "SP";
    const recorte = regiao.recorte || "ambos";

    if (concurso.abrangencia === "nacional") {
      return regiao.verNacionais !== false;
    }
    if (concurso.abrangencia === "estadual") {
      return concurso.uf === uf;
    }
    if (concurso.abrangencia === "regional") {
      return Array.isArray(concurso.ufs) && concurso.ufs.includes(uf);
    }
    if (concurso.abrangencia !== "municipal") return false;
    if (concurso.uf !== uf) return false;

    const mesmoMunicipio = Number(concurso.municipioId) === Number(regiao.municipioId);
    if (!mesmoMunicipio && !regiao.verOutrasCidades) return false;

    const lugar = concurso.capitalOuInterior;
    if (recorte === "capital" && lugar === "interior") return false;
    if (recorte === "interior" && lugar === "capital") return false;
    return true;
  }

  function passaFiltros(concurso, regiao, filtros) {
    if (!concursoVisivel(concurso, regiao)) return false;
    const f = filtros || {};
    if (f.esfera && f.esfera.length && !f.esfera.includes(concurso.esfera)) return false;
    if (f.familia && f.familia.length && !f.familia.includes(concurso.familia)) return false;
    if (f.orgao && f.orgao.trim()) {
      const q = f.orgao.trim().toLowerCase();
      if (!concurso.orgao.toLowerCase().includes(q)) return false;
    }
    if (f.cargo && f.cargo.trim()) {
      const q = f.cargo.trim().toLowerCase();
      const hit = (concurso.cargos || []).some((c) => c.nome.toLowerCase().includes(q));
      if (!hit) return false;
    }
    if (f.banca && f.banca.length && !f.banca.includes(concurso.banca)) return false;
    if (f.escolaridade && f.escolaridade.length) {
      const ok = (concurso.escolaridades || []).some((e) => f.escolaridade.includes(e));
      if (!ok) return false;
    }
    if (f.tipo && f.tipo.length && !f.tipo.includes(concurso.tipo)) return false;
    return true;
  }

  function questaoNoRecorte(questao, filtros) {
    const f = filtros || {};
    if (f.materia && f.materia.length && !f.materia.includes(questao.materia)) return false;
    if (f.escolaridade && f.escolaridade.length && questao.escolaridade) {
      if (!f.escolaridade.includes(questao.escolaridade) && questao.escolaridade !== "geral") return false;
    }
    if (f.banca && f.banca.length && questao.bancaEstilo && !f.banca.includes(questao.bancaEstilo)) {
      return false;
    }
    return true;
  }

  function hojeSaoPaulo(agora) {
    const d = agora instanceof Date ? agora : new Date();
    return d.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  }

  function situacaoExibida(concurso, hoje) {
    if (!concurso) return "";
    const gravada = concurso.situacao;
    if (gravada !== "inscricao_aberta") return gravada;
    if (!concurso.prazoFim) return gravada;
    const dia = hoje || hojeSaoPaulo();
    if (String(concurso.prazoFim) < String(dia)) return "confira_edital";
    return gravada;
  }

  function avisoRecorteEstadual(concurso, recorte) {
    if (!concurso || concurso.abrangencia !== "estadual") return "";
    const lugar = concurso.capitalOuInterior;
    if (lugar !== "capital" && lugar !== "interior") return "";
    if (recorte === "capital" && lugar === "interior") {
      return "Este concurso estadual restringe a prova ao interior. Seu recorte está na capital. O cartão continua visível.";
    }
    if (recorte === "interior" && lugar === "capital") {
      return "Este concurso estadual restringe a prova à capital. Seu recorte está no interior. O cartão continua visível.";
    }
    return "";
  }

  const api = {
    CAPITAL_SP,
    isCapitalMunicipio,
    concursoVisivel,
    passaFiltros,
    questaoNoRecorte,
    hojeSaoPaulo,
    situacaoExibida,
    avisoRecorteEstadual
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ConcurseiraFilters = api;
})(typeof window !== "undefined" ? window : globalThis);
