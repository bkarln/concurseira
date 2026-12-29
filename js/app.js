(function () {
  const F = window.ConcurseiraFilters;
  const P = window.ConcurseiraProgresso;
  const C = window.ConcurseiraConta;
  const DATA = window.CONCURSEIRA_DATA;
  const SUPABASE_URL = "https://imnqsgmnmpzewantblmp.supabase.co";
  const SUPABASE_CHAVE = "sb_publishable_eVW2ewaEnBpokckdcVrNyw_3SzP6K4B";
  const app = document.getElementById("app");
  const nav = document.getElementById("nav");
  let cliente = null;
  let salvarRemotoTimer = null;
  let salvandoRemoto = false;
  let salvarRemotoDeNovo = false;
  const FAMILIAS = [
    ["prefeitura", "Prefeitura"], ["camara", "Câmara"], ["autarquia", "Autarquia"],
    ["administrativo", "Administrativo"], ["educacao", "Educação"], ["policia", "Polícia"],
    ["fiscal", "Fiscal"], ["bancario", "Bancário"], ["tribunal", "Tribunal"],
    ["saude", "Saúde"], ["legislativo", "Legislativo"], ["conselho", "Conselho"]
  ];
  const ESCOLARIDADES = {
    fundamental: "Fundamental",
    medio: "Médio",
    tecnico: "Técnico",
    superior: "Superior",
    geral: "Geral"
  };
  const TIPOS = { concurso: "Concurso", processo_seletivo: "Processo seletivo" };

  const estado = {
    tela: "entrar",
    municipios: [],
    perfil: null,
    sessao: null,
    usuario: null,
    buscaMun: "",
    concursoId: null,
    nomeRascunho: "",
    emailRascunho: "",
    modoAuth: "entrar",
    bancaAberta: "",
    rascunho: rascunhoPadrao(),
    restauracaoPendente: null,
    mensagemProgresso: "",
    erroProgresso: false,
    mensagemAuth: "",
    erroAuth: false,
    avisoConfirmacao: false,
    ocupadoAuth: false,
    falhaCarga: false,
    festaHoje: null
  };

  function rascunhoPadrao() {
    return {
      uf: "SP",
      municipioId: null,
      recorte: "ambos",
      verNacionais: true,
      verOutrasCidades: false,
      escolaridade: ["medio"],
      familia: []
    };
  }

  function hojeSP() {
    return F.hojeSaoPaulo();
  }

  function ontemSP() {
    const d = new Date(hojeSP() + "T12:00:00-03:00");
    d.setDate(d.getDate() - 1);
    return d.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  }

  function chaveLocalAtual() {
    return estado.usuario ? C.chaveLocal(estado.usuario.id) : null;
  }

  function carregarLocal() {
    const chave = chaveLocalAtual();
    if (!chave) return null;
    try { return JSON.parse(localStorage.getItem(chave) || "null"); }
    catch (e) { return null; }
  }

  function salvarLocal() {
    const chave = chaveLocalAtual();
    if (!chave || !estado.perfil) return;
    localStorage.setItem(chave, JSON.stringify(estado.perfil));
  }

  function salvar() {
    salvarLocal();
    agendarSalvarRemoto();
  }

  function avisoProgresso() {
    return "A conta em que você entrou guarda o estudo. O arquivo continua útil como cópia.";
  }

  function criarCliente() {
    if (cliente) return cliente;
    if (!window.supabase || typeof window.supabase.createClient !== "function") return null;
    cliente = window.supabase.createClient(SUPABASE_URL, SUPABASE_CHAVE, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return cliente;
  }

  function limparEstudoDaTela() {
    estado.perfil = null;
    estado.sessao = null;
    estado.concursoId = null;
    estado.festaHoje = null;
    estado.restauracaoPendente = null;
    estado.progressoGuardado = null;
    estado.rascunho = rascunhoPadrao();
    estado.nomeRascunho = "";
    estado.mensagemProgresso = "";
    estado.erroProgresso = false;
  }

  function aplicarPerfil(perfil) {
    estado.perfil = perfil;
    garantirProgresso(estado.perfil);
    estado.nomeRascunho = perfil.nome || "";
    estado.tela = perfil.nome && perfil.regiao && perfil.regiao.municipioId ? "inicio" : (perfil.nome ? "onboarding" : "conta");
  }

  async function carregarProgressoRemoto() {
    const sb = criarCliente();
    if (!sb || !estado.usuario) return { ok: false, erro: "Não foi possível conferir a sessão. Tente de novo." };
    const { data, error } = await sb
      .from("progresso_estudo")
      .select("dados")
      .eq("user_id", estado.usuario.id)
      .maybeSingle();
    if (error) {
      return { ok: false, erro: C.ehFalhaDeRede(error) ? C.mensagemAuth(error, "sessao") : "Não foi possível ler o progresso desta conta." };
    }
    if (!data) return { ok: true, perfil: null };
    return C.lerNuvem(data.dados, opcoesProgresso(), P);
  }

  async function salvarRemoto() {
    const sb = criarCliente();
    if (!sb || !estado.usuario || !estado.perfil) return;
    if (salvandoRemoto) {
      salvarRemotoDeNovo = true;
      return;
    }
    const pacote = P.montarExportacao(estado.perfil);
    if (!pacote) return;
    salvandoRemoto = true;
    try {
      const { error } = await sb.from("progresso_estudo").upsert({
        user_id: estado.usuario.id,
        dados: pacote,
        atualizado_em: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (error) {
        estado.erroProgresso = true;
        estado.mensagemProgresso = C.ehFalhaDeRede(error)
          ? "O estudo ficou neste navegador, mas a conta não pôde ser atualizada agora."
          : "O estudo ficou neste navegador, mas não foi possível guardar na conta agora.";
      }
    } catch (e) {
      estado.erroProgresso = true;
      estado.mensagemProgresso = "O estudo ficou neste navegador, mas a conta não pôde ser atualizada agora.";
    } finally {
      salvandoRemoto = false;
      if (salvarRemotoDeNovo) {
        salvarRemotoDeNovo = false;
        salvarRemoto();
      }
    }
  }

  function agendarSalvarRemoto() {
    if (!estado.usuario || !estado.perfil) return;
    clearTimeout(salvarRemotoTimer);
    salvarRemotoTimer = setTimeout(() => { salvarRemoto(); }, 350);
  }

  async function entrarComUsuario(usuario) {
    estado.usuario = { id: usuario.id, email: usuario.email || "" };
    estado.emailRascunho = usuario.email || estado.emailRascunho;
    estado.mensagemAuth = "";
    estado.erroAuth = false;
    estado.avisoConfirmacao = false;
    estado.falhaCarga = false;
    limparEstudoDaTela();
    const remoto = await carregarProgressoRemoto();
    if (!remoto.ok) {
      const local = carregarLocal();
      if (local && local.regiao && local.regiao.municipioId) {
        aplicarPerfil(local);
        estado.erroProgresso = true;
        estado.mensagemProgresso = remoto.erro + " O estudo deste navegador continua visível.";
        render();
        return;
      }
      estado.falhaCarga = true;
      estado.erroAuth = true;
      estado.mensagemAuth = remoto.erro;
      estado.tela = "carga";
      render();
      return;
    }
    if (remoto.perfil) {
      aplicarPerfil(remoto.perfil);
      salvarLocal();
      render();
      return;
    }
    const local = carregarLocal();
    if (local && local.nome) {
      if (local.regiao && local.regiao.municipioId) {
        aplicarPerfil(local);
        salvar();
      } else {
        estado.nomeRascunho = local.nome;
        estado.tela = "onboarding";
      }
      render();
      return;
    }
    estado.falhaCarga = false;
    estado.tela = "conta";
    render();
  }

  function telaCarga() {
    app.innerHTML = `
      <section class="cartao inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>Não foi possível abrir o estudo</h1>
        <p class="ruim">${texto(estado.mensagemAuth || "Não foi possível ler o progresso desta conta.")}</p>
        <p>A entrada na conta não mostrou o estudo de outra pessoa. Tente de novo.</p>
        <div class="acoes-inicio">
          <button class="btn principal gigante" id="tentar-carga">Tentar de novo</button>
          <button class="btn" id="sair-carga">Sair</button>
        </div>
      </section>`;
    document.getElementById("tentar-carga").onclick = () => {
      if (estado.usuario) entrarComUsuario(estado.usuario);
    };
    document.getElementById("sair-carga").onclick = sairDaConta;
  }

  function progressoVazio() {
    const habilidades = {};
    DATA.habilidades.forEach((h) => {
      habilidades[h.id] = { acertos: 0, erros: 0, vistas: 0, loop: false };
    });
    return {
      habilidades,
      erros: [],
      ofensiva: 0,
      ultimaLicao: null,
      licoes: 0
    };
  }

  function garantirProgresso(perfil) {
    if (!perfil.progresso) perfil.progresso = progressoVazio();
    DATA.habilidades.forEach((h) => {
      const p = perfil.progresso.habilidades[h.id] || { acertos: 0, erros: 0, vistas: 0 };
      if (typeof p.loop !== "boolean") p.loop = false;
      perfil.progresso.habilidades[h.id] = p;
    });
    if (!Array.isArray(perfil.progresso.erros)) perfil.progresso.erros = [];
    if (!perfil.filtros) perfil.filtros = { esfera: [], familia: [], orgao: "", cargo: "", banca: [], materia: [], tipo: [], modo: "licao" };
    if (!Array.isArray(perfil.filtros.tipo)) perfil.filtros.tipo = [];
    if (!Array.isArray(perfil.filtros.banca)) perfil.filtros.banca = [];
    if (!Array.isArray(perfil.filtros.familia)) perfil.filtros.familia = [];
  }

  function filtrosAtuais() {
    const p = estado.perfil;
    return {
      esfera: p.filtros.esfera || [],
      familia: p.filtros.familia || [],
      orgao: p.filtros.orgao || "",
      cargo: p.filtros.cargo || "",
      banca: p.filtros.banca || [],
      escolaridade: p.regiao.escolaridade || [],
      materia: p.filtros.materia || [],
      tipo: p.filtros.tipo || [],
      modo: p.filtros.modo || "licao"
    };
  }

  function concursosFiltrados() {
    const f = filtrosAtuais();
    return DATA.concursos.filter((c) => F.passaFiltros(c, estado.perfil.regiao, f));
  }

  function questoesDoRecorte() {
    const f = filtrosAtuais();
    return DATA.questoes.filter((q) => {
      if (!q.origem || !q.explicacao || !q.explicacao.texto || !q.explicacao.revisadoPor) return false;
      if (f.materia.length && !f.materia.includes(q.materia)) return false;
      if (f.escolaridade.length && q.escolaridade && q.escolaridade !== "geral" && !f.escolaridade.includes(q.escolaridade)) return false;
      return true;
    });
  }

  function preferirBanca(lista) {
    const bancas = filtrosAtuais().banca;
    if (!bancas.length) return lista.slice();
    const preferidas = lista.filter((q) => bancas.includes(q.bancaEstilo));
    const resto = lista.filter((q) => !bancas.includes(q.bancaEstilo));
    return preferidas.concat(resto);
  }

  function habilidadeFraca() {
    const prog = estado.perfil.progresso.habilidades;
    return DATA.habilidades.slice().sort((a, b) => {
      const pa = prog[a.id] || { acertos: 0, vistas: 0 };
      const pb = prog[b.id] || { acertos: 0, vistas: 0 };
      const ra = pa.vistas ? pa.acertos / pa.vistas : 0;
      const rb = pb.vistas ? pb.acertos / pb.vistas : 0;
      return ra - rb || pa.vistas - pb.vistas;
    });
  }

  function habilidadeEhFraca(id) {
    const p = estado.perfil.progresso.habilidades[id] || { acertos: 0, vistas: 0 };
    return p.vistas >= 2 && (p.acertos / p.vistas) < 0.7;
  }

  function habilidadeAvancada(p) {
    return !!(p && p.acertos >= 3 && p.loop);
  }

  function montarLicao() {
    const banco = preferirBanca(questoesDoRecorte());
    if (banco.length < 6) return { erro: "O filtro de matéria ou escolaridade deixou menos de 6 questões. Solte um filtro para montar a lição." };
    const ordem = habilidadeFraca();
    const escolhidas = [];
    const usadas = new Set();
    ordem.forEach((h) => {
      const q = banco.find((item) => item.habilidade === h.id && !usadas.has(item.id));
      if (q && escolhidas.length < 7) {
        escolhidas.push(q);
        usadas.add(q.id);
      }
    });
    ordem.forEach((h) => {
      banco.filter((q) => q.habilidade === h.id).forEach((q) => {
        const reserva = banco.filter((item) => item.habilidade === h.id && !usadas.has(item.id)).length;
        if (escolhidas.length < 7 && !usadas.has(q.id) && reserva > 1) {
          escolhidas.push(q);
          usadas.add(q.id);
        }
      });
    });
    banco.forEach((q) => {
      if (escolhidas.length < 7 && !usadas.has(q.id)) {
        escolhidas.push(q);
        usadas.add(q.id);
      }
    });
    banco.forEach((q) => {
      if (escolhidas.length < 7 && !usadas.has(q.id)) {
        escolhidas.push(q);
        usadas.add(q.id);
      }
    });
    const hab = DATA.habilidades.find((h) => h.id === escolhidas[0].habilidade);
    return { questoes: escolhidas, ensino: hab };
  }

  function nomeMunicipio(id) {
    const m = estado.municipios.find((x) => Number(x.id) === Number(id));
    return m ? m.nome : "município";
  }

  function texto(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function situacaoLabel(s) {
    return ({
      inscricao_aberta: "Inscrição aberta",
      em_andamento: "Em andamento",
      confira_edital: "Confira o edital",
      previsto: "Previsto",
      encerrado: "Encerrado"
    })[s] || s;
  }

  function situacaoDoConcurso(c) {
    return F.situacaoExibida(c, hojeSP());
  }

  function escolaridadeLabel(lista) {
    return (lista || []).map((e) => ESCOLARIDADES[e] || e).join(", ");
  }

  function tipoLabel(tipo) {
    return TIPOS[tipo] || tipo || "";
  }

  function formatoLabel(formato) {
    if (formato === "certo_errado") return "certo ou errado";
    if (formato === "multipla") return "múltipla escolha";
    return "misto";
  }

  function formatoMaisComum(lista) {
    const cont = { certo_errado: 0, multipla: 0 };
    lista.forEach((q) => {
      if (cont[q.formato] != null) cont[q.formato] += 1;
    });
    if (cont.certo_errado > cont.multipla) return "certo_errado";
    if (cont.multipla > cont.certo_errado) return "multipla";
    return lista[0] ? lista[0].formato : "multipla";
  }

  function escolhaTexto(q, escolha, branco) {
    if (branco || escolha == null) return "em branco";
    if (q.formato === "certo_errado") return escolha;
    return q.alternativas[escolha] || "nenhuma";
  }

  function htmlMascote(classe) {
    return `<svg class="mascote ${classe || "mascote-grande"}" viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="72" rx="18" ry="4" fill="#d7f5b8"/>
      <circle cx="22" cy="22" r="10" fill="#7ed321"/>
      <circle cx="58" cy="22" r="10" fill="#7ed321"/>
      <circle cx="22" cy="22" r="5" fill="#c8f58a"/>
      <circle cx="58" cy="22" r="5" fill="#c8f58a"/>
      <circle cx="40" cy="42" r="24" fill="#58cc02"/>
      <circle cx="40" cy="46" r="16" fill="#fff"/>
      <circle cx="34" cy="44" r="3.2" fill="#3c3c3c"/>
      <circle cx="46" cy="44" r="3.2" fill="#3c3c3c"/>
      <circle cx="35.2" cy="43" r="1.1" fill="#fff"/>
      <circle cx="47.2" cy="43" r="1.1" fill="#fff"/>
      <path d="M33 52c2.4 3.2 11.6 3.2 14 0" stroke="#3c3c3c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <rect x="52" y="50" width="16" height="4" rx="2" fill="#ffc800" transform="rotate(28 60 52)"/>
    </svg>`;
  }

  function htmlPassos(atual, total) {
    let html = `<div class="passos" aria-hidden="true">`;
    for (let i = 1; i <= total; i += 1) html += `<span class="${i <= atual ? "feito" : ""}"></span>`;
    return html + `</div>`;
  }

  function atualizarHud() {
    const hud = document.getElementById("hud");
    const hudLicao = document.getElementById("hud-licao");
    const temPerfil = !!estado.usuario && !!estado.perfil;
    hud.hidden = !temPerfil;
    document.body.classList.toggle("tem-perfil", temPerfil);
    const emLicao = estado.tela === "licao" && !!estado.sessao;
    document.body.classList.toggle("em-licao", emLicao);
    hudLicao.hidden = !emLicao;
    if (temPerfil) {
      const p = estado.perfil.progresso;
      document.getElementById("hud-ofensiva-n").textContent = String(p.ofensiva || 0);
      const feita = p.ultimaLicao === hojeSP();
      document.getElementById("hud-meta").textContent = feita ? "Meta feita" : "Meta: 1 lição";
      const ofensivaHud = document.querySelector(".hud-ofensiva");
      const metaHud = document.getElementById("hud-meta");
      if (estado.festaHoje && estado.tela === "inicio") {
        ofensivaHud.classList.remove("pulso");
        metaHud.classList.remove("pulso");
        void ofensivaHud.offsetWidth;
        ofensivaHud.classList.add("pulso");
        metaHud.classList.add("pulso");
      }
    }
    if (emLicao) atualizarProgressoLicao();
  }

  function atualizarProgressoLicao() {
    const s = estado.sessao;
    if (!s) return;
    const total = s.questoes.length || 1;
    const pct = Math.max(8, Math.round(((s.indice + 1) / total) * 100));
    const barra = document.querySelector("#hud-progresso > span");
    if (barra) barra.style.width = pct + "%";
    const rotulo = s.modo === "simulado" ? "Simulado" : "Questão";
    const txt = document.getElementById("hud-licao-txt");
    if (txt) txt.textContent = rotulo + " " + (s.indice + 1) + " de " + total;
  }

  function render() {
    const autenticada = !!estado.usuario;
    nav.hidden = !autenticada || !estado.perfil;
    nav.querySelectorAll("button").forEach((b) => {
      const telaNav = estado.tela === "concurso" ? "catalogo" : estado.tela;
      b.classList.toggle("ativo", b.dataset.tela === telaNav);
    });
    if (!autenticada) estado.tela = "entrar";
    else if (estado.falhaCarga) estado.tela = "carga";
    else if (!estado.perfil && estado.tela !== "conta" && estado.tela !== "onboarding") estado.tela = estado.nomeRascunho ? "onboarding" : "conta";
    else if (estado.perfil && !estado.perfil.nome && estado.tela !== "conta") estado.tela = "conta";
    nav.hidden = !autenticada || !estado.perfil;
    atualizarHud();
    const telas = {
      entrar: telaEntrar,
      carga: telaCarga,
      conta: telaConta,
      onboarding: telaOnboarding,
      inicio: telaInicio,
      trilha: telaTrilha,
      catalogo: telaCatalogo,
      concurso: telaConcurso,
      filtros: telaFiltros,
      perfil: telaPerfil,
      licao: telaLicao,
      fim: telaFim
    };
    (telas[estado.tela] || telaInicio)();
  }

  function telaEntrar() {
    const criar = estado.modoAuth === "criar";
    app.innerHTML = `
      <section class="cartao inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>${criar ? "Criar conta" : "Entrar"}</h1>
        <p>Use e-mail e senha. A conta guarda o estudo.</p>
        <div class="abas-auth">
          <button class="btn${criar ? "" : " marcado"}" type="button" id="modo-entrar">Entrar</button>
          <button class="btn${criar ? " marcado" : ""}" type="button" id="modo-criar">Criar conta</button>
        </div>
        ${criar ? `<p class="aviso">Depois de criar a conta, abra o e-mail de confirmação. Só então você consegue entrar.</p>` : ""}
        <p class="aviso">${texto(avisoProgresso())} Sem entrar, o estudo desta conta não aparece.</p>
        <label class="campo">E-mail
          <input id="email" type="email" maxlength="120" value="${texto(estado.emailRascunho)}" placeholder="seu@email.com" autocomplete="email">
        </label>
        <label class="campo">Senha
          <input id="senha" type="password" maxlength="72" placeholder="${criar ? "Pelo menos 6 caracteres" : "Sua senha"}" autocomplete="${criar ? "new-password" : "current-password"}">
        </label>
        ${estado.mensagemAuth ? `<p class="${estado.erroAuth ? "ruim" : "ok"}">${texto(estado.mensagemAuth)}</p>` : ""}
        <button class="btn principal gigante" id="enviar-auth" ${estado.ocupadoAuth ? "disabled" : ""}>${estado.ocupadoAuth ? "Aguarde…" : (criar ? "Criar conta" : "Entrar")}</button>
      </section>`;
    document.getElementById("modo-entrar").onclick = () => {
      estado.modoAuth = "entrar";
      estado.mensagemAuth = "";
      estado.erroAuth = false;
      estado.avisoConfirmacao = false;
      render();
    };
    document.getElementById("modo-criar").onclick = () => {
      estado.modoAuth = "criar";
      estado.mensagemAuth = "";
      estado.erroAuth = false;
      render();
    };
    const email = document.getElementById("email");
    const senha = document.getElementById("senha");
    email.oninput = () => { estado.emailRascunho = email.value; };
    document.getElementById("enviar-auth").onclick = () => enviarAuth(email.value, senha.value);
    senha.addEventListener("keydown", (e) => {
      if (e.key === "Enter") enviarAuth(email.value, senha.value);
    });
    email.focus();
  }

  async function enviarAuth(emailBruto, senha) {
    if (estado.ocupadoAuth) return;
    const email = String(emailBruto || "").trim();
    estado.emailRascunho = email;
    if (!C.emailValido(email)) {
      estado.erroAuth = true;
      estado.mensagemAuth = "Informe um e-mail válido.";
      render();
      return;
    }
    if (!C.senhaValida(senha)) {
      estado.erroAuth = true;
      estado.mensagemAuth = "A senha precisa ter pelo menos 6 caracteres.";
      render();
      return;
    }
    const sb = criarCliente();
    if (!sb) {
      estado.erroAuth = true;
      estado.mensagemAuth = "Não foi possível carregar o serviço de contas. Confira a conexão e tente de novo.";
      render();
      return;
    }
    estado.ocupadoAuth = true;
    estado.erroAuth = false;
    estado.mensagemAuth = "";
    render();
    try {
      if (estado.modoAuth === "criar") {
        const { data, error } = await sb.auth.signUp({ email, password: senha });
        estado.ocupadoAuth = false;
        if (error) {
          estado.erroAuth = true;
          estado.mensagemAuth = C.mensagemAuth(error, "criar");
          render();
          return;
        }
        if (data.session && data.user) {
          await entrarComUsuario(data.user);
          return;
        }
        estado.modoAuth = "entrar";
        estado.avisoConfirmacao = true;
        estado.erroAuth = false;
        estado.mensagemAuth = "Conta criada. Abra o e-mail de confirmação e depois entre com o mesmo e-mail e senha.";
        render();
        return;
      }
      const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
      estado.ocupadoAuth = false;
      if (error || !data.session || !data.user) {
        estado.erroAuth = true;
        estado.mensagemAuth = C.mensagemAuth(error || { message: "login failed" }, "entrar");
        render();
        return;
      }
      await entrarComUsuario(data.user);
    } catch (e) {
      estado.ocupadoAuth = false;
      estado.erroAuth = true;
      estado.mensagemAuth = C.mensagemAuth(e, estado.modoAuth === "criar" ? "criar" : "entrar");
      render();
    }
  }

  function telaConta() {
    const nomeAtual = (estado.perfil && estado.perfil.nome) || estado.nomeRascunho || "";
    app.innerHTML = `
      <section class="cartao inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>Como você quer ser chamada?</h1>
        <p>Informe um nome ou apelido. A conta já está aberta com ${texto(estado.usuario && estado.usuario.email ? estado.usuario.email : "o seu e-mail")}.</p>
        <p class="aviso">${texto(avisoProgresso())}</p>
        <label class="campo">Nome ou apelido
          <input id="nome" type="text" maxlength="40" value="${texto(nomeAtual)}" placeholder="Como prefere ser chamada" autocomplete="nickname">
        </label>
        <button class="btn principal gigante" id="seguir-conta" ${nomeAtual.trim() ? "" : "disabled"}>Continuar</button>
      </section>
      ${htmlLevarProgresso(false)}`;
    const campo = document.getElementById("nome");
    const botao = document.getElementById("seguir-conta");
    campo.oninput = () => {
      estado.nomeRascunho = campo.value;
      botao.disabled = !campo.value.trim();
    };
    botao.onclick = () => {
      const nome = campo.value.trim();
      if (!nome) return;
      estado.nomeRascunho = nome;
      if (estado.perfil) {
        estado.perfil.nome = nome;
        salvar();
        estado.tela = "inicio";
      } else {
        estado.tela = "onboarding";
      }
      render();
    };
    ligarLevarProgresso();
    campo.focus();
  }

  function telaOnboarding() {
    const r = estado.rascunho;
    const passo = r.passo || 1;
    if (passo === 1) {
      app.innerHTML = `
        <section class="cartao">
          ${htmlPassos(1, 4)}
          <h1>Onde você vai prestar concurso?</h1>
          <p>A primeira versão cobre São Paulo. A lista de municípios vem do IBGE.</p>
          <label class="campo">UF
            <select id="uf">
              <option value="SP">São Paulo</option>
            </select>
          </label>
          <label class="campo">Buscar município
            <input id="busca" type="search" value="${texto(estado.buscaMun)}" placeholder="Digite o nome da cidade">
          </label>
          <div class="lista-mun" id="lista"></div>
          <p class="muted" id="mun-escolhido">${r.municipioId ? "Escolhido: " + texto(nomeMunicipio(r.municipioId)) : "Nenhum município escolhido."}</p>
          <button class="btn principal gigante" id="seguir" ${r.municipioId ? "" : "disabled"}>Continuar</button>
        </section>`;
      const lista = document.getElementById("lista");
      const termo = estado.buscaMun.trim().toLowerCase();
      estado.municipios
        .filter((m) => !termo || m.nome.toLowerCase().includes(termo))
        .slice(0, 80)
        .forEach((m) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = m.nome;
          if (Number(r.municipioId) === Number(m.id)) b.classList.add("escolhido");
          b.onclick = () => { r.municipioId = m.id; render(); };
          lista.appendChild(b);
        });
      document.getElementById("busca").oninput = (e) => {
        estado.buscaMun = e.target.value;
        const termo = estado.buscaMun.trim().toLowerCase();
        lista.innerHTML = "";
        estado.municipios
          .filter((m) => !termo || m.nome.toLowerCase().includes(termo))
          .slice(0, 80)
          .forEach((m) => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = m.nome;
            if (Number(r.municipioId) === Number(m.id)) b.classList.add("escolhido");
            b.onclick = () => { r.municipioId = m.id; render(); };
            lista.appendChild(b);
          });
      };
      document.getElementById("seguir").onclick = () => { r.passo = 2; render(); };
      return;
    }
    if (passo === 2) {
      app.innerHTML = `
        <section class="cartao">
          ${htmlPassos(2, 4)}
          <h1>Capital, interior ou os dois?</h1>
          <p>Você estuda a partir de <strong>${texto(nomeMunicipio(r.municipioId))}</strong>.</p>
          <div class="linha" id="recorte"></div>
          <label class="campo"><span><input type="checkbox" id="nacionais" ${r.verNacionais ? "checked" : ""}> Ver também concursos nacionais</span></label>
          <label class="campo"><span><input type="checkbox" id="outras" ${r.verOutrasCidades ? "checked" : ""}> Ver concursos de outras cidades de São Paulo</span></label>
          <p class="muted">Sem essa marca, concurso municipal de outra cidade fica de fora.</p>
          <div class="linha">
            <button class="btn" id="voltar">Voltar</button>
            <button class="btn principal" id="seguir">Continuar</button>
          </div>
        </section>`;
      const box = document.getElementById("recorte");
      [["capital", "Capital"], ["interior", "Interior"], ["ambos", "Os dois"]].forEach(([id, nome]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (r.recorte === id ? " marcado" : "");
        b.textContent = nome;
        b.onclick = () => { r.recorte = id; render(); };
        box.appendChild(b);
      });
      document.getElementById("nacionais").onchange = (e) => { r.verNacionais = e.target.checked; };
      document.getElementById("outras").onchange = (e) => { r.verOutrasCidades = e.target.checked; };
      document.getElementById("voltar").onclick = () => { r.passo = 1; render(); };
      document.getElementById("seguir").onclick = () => { r.passo = 3; render(); };
      return;
    }
    if (passo === 3) {
      app.innerHTML = `
        <section class="cartao">
          ${htmlPassos(3, 4)}
          <h1>Escolaridade</h1>
          <p>Pode marcar mais de uma.</p>
          <div class="linha" id="esc"></div>
          <h2>Tipo de concurso</h2>
          <p class="muted">Se pular, a trilha administrativa aparece junto com prefeitura, câmara e autarquia do recorte.</p>
          <div class="linha" id="fam"></div>
          <div class="linha">
            <button class="btn" id="voltar">Voltar</button>
            <button class="btn principal" id="seguir">Continuar</button>
          </div>
        </section>`;
      [["fundamental", "Fundamental"], ["medio", "Médio"], ["tecnico", "Técnico"], ["superior", "Superior"]].forEach(([id, nome]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (r.escolaridade.includes(id) ? " marcado" : "");
        b.textContent = nome;
        b.onclick = () => {
          r.escolaridade = r.escolaridade.includes(id) ? r.escolaridade.filter((x) => x !== id) : r.escolaridade.concat(id);
          if (!r.escolaridade.length) r.escolaridade = [id];
          render();
        };
        document.getElementById("esc").appendChild(b);
      });
      FAMILIAS.forEach(([id, nome]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (r.familia.includes(id) ? " marcado" : "");
        b.textContent = nome;
        b.onclick = () => {
          r.familia = r.familia.includes(id) ? r.familia.filter((x) => x !== id) : r.familia.concat(id);
          render();
        };
        document.getElementById("fam").appendChild(b);
      });
      document.getElementById("voltar").onclick = () => { r.passo = 2; render(); };
      document.getElementById("seguir").onclick = () => { r.passo = 4; render(); };
      return;
    }
    const recorteNome = { capital: "capital", interior: "interior", ambos: "capital e interior" }[r.recorte];
    app.innerHTML = `
      <section class="cartao">
        ${htmlPassos(4, 4)}
        ${htmlMascote("mascote-grande")}
        <h1>Seu recorte</h1>
        <p>${texto(estado.nomeRascunho)}, você vai ver concursos de <strong>${texto(nomeMunicipio(r.municipioId))}</strong>, do estado de São Paulo${r.verNacionais ? " e os nacionais" : ""}.</p>
        <p>Capital/interior: ${texto(recorteNome)}.</p>
        <p>Escolaridade: ${texto(escolaridadeLabel(r.escolaridade))}.</p>
        <p class="aviso">${texto(DATA.avisoCatalogo)}</p>
        <p class="muted">${texto(avisoProgresso())}</p>
        <div class="linha">
          <button class="btn" id="voltar">Voltar</button>
          <button class="btn principal gigante" id="confirmar">Confirmar e ir para a lição</button>
        </div>
      </section>`;
    document.getElementById("voltar").onclick = () => { r.passo = 3; render(); };
    document.getElementById("confirmar").onclick = () => {
      const anterior = estado.perfil && estado.perfil.progresso ? estado.perfil.progresso : progressoVazio();
      estado.perfil = {
        nome: estado.nomeRascunho.trim(),
        regiao: {
          uf: "SP",
          municipioId: r.municipioId,
          recorte: r.recorte,
          verNacionais: r.verNacionais,
          verOutrasCidades: r.verOutrasCidades,
          escolaridade: r.escolaridade.slice()
        },
        filtros: {
          esfera: [],
          familia: r.familia.slice(),
          orgao: "",
          cargo: "",
          banca: [],
          materia: [],
          tipo: [],
          modo: "licao"
        },
        progresso: estado.progressoGuardado || anterior,
        primeiraLicao: !(estado.perfil && estado.perfil.progresso && estado.perfil.progresso.licoes)
      };
      garantirProgresso(estado.perfil);
      salvar();
      iniciarLicao("licao");
    };
  }

  function telaInicio() {
    const p = estado.perfil.progresso;
    const feita = p.ultimaLicao === hojeSP();
    const n = concursosFiltrados().length;
    const festa = estado.festaHoje;
    const htmlFesta = festa ? `
      <section class="cartao celebracao" id="celebracao-hoje">
        ${htmlMascote("mascote-grande mascote-festa")}
        <h2>Lição do dia concluída!</h2>
        <p>Ofensiva: ${festa.ofensiva} ${festa.ofensiva === 1 ? "dia" : "dias"}. Meta de hoje: feita.</p>
        <div class="stats">
          <div class="stat fogo pulso"><span>Ofensiva</span><strong>${festa.ofensiva} ${festa.ofensiva === 1 ? "dia" : "dias"}</strong></div>
          <div class="stat meta pulso"><span>Meta de hoje</span><strong>Feita</strong></div>
        </div>
      </section>` : "";
    app.innerHTML = htmlFesta + `
      <section class="cartao inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>Lição do dia</h1>
        <p>${texto(estado.perfil.nome)}, meta curta: uma lição de 8 a 12 minutos. ${feita ? "A lição de hoje já foi feita. Você pode treinar de novo." : "Concluir a lição mantém a ofensiva."}</p>
        <div class="stats">
          <div class="stat fogo${festa ? " pulso" : ""}"><span>Ofensiva</span><strong>${p.ofensiva} ${p.ofensiva === 1 ? "dia" : "dias"}</strong></div>
          <div class="stat meta${festa ? " pulso" : ""}"><span>Meta de hoje</span><strong>${feita ? "Feita" : "1 lição"}</strong></div>
        </div>
        <p class="muted">${texto(nomeMunicipio(estado.perfil.regiao.municipioId))} · ${n} concurso${n === 1 ? "" : "s"} neste recorte</p>
        <p class="muted">${texto(avisoProgresso())}</p>
        ${estado.mensagemProgresso ? `<p class="${estado.erroProgresso ? "ruim" : "ok"}">${texto(estado.mensagemProgresso)}</p>` : ""}
        <div class="acoes-inicio">
          <button class="btn principal gigante" id="comecar">${feita ? "Treinar de novo" : "Começar"}</button>
          <div class="acoes-sec">
            <button class="btn" id="revisao">Revisar</button>
            <button class="btn" id="simulado">Simulado curto</button>
          </div>
        </div>
      </section>
      <section class="cartao">
        <h2>Como a questão é ensinada</h2>
        <p>Ler o comando, olhar o estilo da banca, responder, eliminar alternativas, conferir o gabarito e ler a explicação. Se errar, a mesma habilidade volta ainda nesta lição.</p>
      </section>`;
    document.getElementById("comecar").onclick = () => { estado.festaHoje = null; iniciarLicao("licao"); };
    document.getElementById("revisao").onclick = () => { estado.festaHoje = null; iniciarLicao("revisao"); };
    document.getElementById("simulado").onclick = () => { estado.festaHoje = null; iniciarLicao("simulado"); };
    if (festa) window.scrollTo(0, 0);
  }

  function telaTrilha() {
    const prog = estado.perfil.progresso.habilidades;
    app.innerHTML = `<section class="cartao"><h1>Trilha</h1><p class="muted">A habilidade fica avançada com pelo menos 3 acertos e depois de passar pelo loop de ensino, inclusive quando você erra e lê a explicação.</p></section>`;
    DATA.materias.forEach((m, mi) => {
      const bloco = document.createElement("section");
      bloco.className = "unidade";
      bloco.innerHTML = `<header class="unidade-topo"><p class="unidade-kicker">Unidade ${mi + 1}</p><h2>${texto(m.nome)}</h2></header><div class="caminho"></div>`;
      const caminho = bloco.querySelector(".caminho");
      DATA.habilidades.filter((h) => h.materia === m.id).forEach((h, i) => {
        const p = prog[h.id] || { acertos: 0, vistas: 0, loop: false };
        const avancada = habilidadeAvancada(p);
        const fraca = habilidadeEhFraca(h.id);
        const no = document.createElement("div");
        no.className = "no" + (avancada ? " avancada" : "") + (fraca && !avancada ? " fraca" : "");
        const bola = document.createElement("button");
        bola.type = "button";
        bola.className = "no-bola";
        bola.textContent = avancada ? "★" : String(i + 1);
        bola.setAttribute("aria-label", "Treinar " + h.nome);
        const info = document.createElement("div");
        info.className = "no-info";
        info.innerHTML = `<strong>${texto(h.nome)}</strong>${avancada ? ' <span class="pill avancada">Avançada</span>' : ""}<div class="muted">${texto(h.ensino)}</div><div class="muted">${p.acertos}/${p.vistas || 0} · ${avancada ? "Passou pelo loop e acertou o bastante." : (p.loop ? "Já passou pelo loop. Faltam acertos para avançar." : "Ainda não passou pelo loop desta habilidade.")}</div>`;
        const btn = document.createElement("button");
        btn.className = "btn principal";
        btn.textContent = "Treinar";
        const abrir = () => iniciarLicao("assunto", h.id);
        bola.onclick = abrir;
        btn.onclick = abrir;
        no.onclick = (e) => {
          if (e.target.closest("button")) return;
          abrir();
        };
        info.appendChild(btn);
        no.appendChild(bola);
        no.appendChild(info);
        caminho.appendChild(no);
      });
      app.appendChild(bloco);
    });
  }

  function diagnosticoVazio() {
    const f = filtrosAtuais();
    const testes = [
      ["família", () => { f.familia = []; }],
      ["esfera", () => { f.esfera = []; }],
      ["banca", () => { f.banca = []; }],
      ["órgão", () => { f.orgao = ""; }],
      ["cargo", () => { f.cargo = ""; }],
      ["escolaridade", () => { f.escolaridade = []; }],
      ["tipo", () => { f.tipo = []; }]
    ];
    for (const [nome, soltar] of testes) {
      const copia = Object.assign({}, f);
      soltar();
      const n = DATA.concursos.filter((c) => F.passaFiltros(c, Object.assign({}, estado.perfil.regiao, { escolaridade: f.escolaridade }), f)).length;
      Object.assign(f, copia);
      if (n > 0) return nome;
    }
    if (!estado.perfil.regiao.verOutrasCidades) return "região (outras cidades)";
    return "combinação atual";
  }

  function htmlAvisoEstadual(c) {
    const aviso = F.avisoRecorteEstadual(c, estado.perfil.regiao.recorte);
    return aviso ? `<p class="aviso">${texto(aviso)}</p>` : "";
  }

  function telaCatalogo() {
    const lista = concursosFiltrados();
    app.innerHTML = `
      <section class="cartao">
        <h1>Concursos do recorte</h1>
        <p>${texto(DATA.avisoCatalogo)}</p>
        <p class="muted">Conferido em 28/12/2026. A fonte do cartão é o site da banca. Isto não é a lista de todos os concursos da cidade.</p>
      </section>`;
    if (!lista.length) {
      const motivo = diagnosticoVazio();
      const vazio = document.createElement("section");
      vazio.className = "cartao";
      vazio.innerHTML = `<p>Nenhum concurso passou nos filtros. O filtro que mais provavelmente esvaziou a lista: <strong>${texto(motivo)}</strong>.</p>
        <button class="btn" id="soltar">Soltar o último filtro de família, banca ou tipo</button>`;
      app.appendChild(vazio);
      document.getElementById("soltar").onclick = () => {
        if (estado.perfil.filtros.banca.length) estado.perfil.filtros.banca = [];
        else if (estado.perfil.filtros.familia.length) estado.perfil.filtros.familia = [];
        else if ((estado.perfil.filtros.tipo || []).length) estado.perfil.filtros.tipo = [];
        else estado.perfil.regiao.verOutrasCidades = true;
        salvar();
        render();
      };
      return;
    }
    lista.forEach((c) => {
      const card = document.createElement("article");
      card.className = "cartao cartao-jogo";
      const cargos = (c.cargos || []).map((x) => x.nome).join(", ");
      card.innerHTML = `
        <p class="pill">${texto(situacaoLabel(situacaoDoConcurso(c)))}</p>
        <h2>${texto(c.orgao)}</h2>
        <p class="meta-linha">${texto(cargos)} · ${texto(c.banca)} · ${texto(c.esfera)} · ${texto(c.familia)}</p>
        <p>Escolaridade: ${texto(escolaridadeLabel(c.escolaridades))} · Tipo: ${texto(tipoLabel(c.tipo))}</p>
        <p>${texto(c.prazo || "")}</p>
        ${c.lotacao ? `<p class="muted">${texto(c.lotacao)}</p>` : ""}
        ${htmlAvisoEstadual(c)}
        ${c.aviso ? `<p class="aviso">${texto(c.aviso)}</p>` : ""}
        <p class="muted">Conferido em ${texto(c.conferidoEm)}. <a href="${texto(c.editalUrl)}" target="_blank" rel="noopener">Abrir site da banca</a></p>
        <button class="btn principal gigante abrir-concurso" type="button">Abrir concurso</button>`;
      card.querySelector(".abrir-concurso").onclick = () => {
        estado.concursoId = c.id;
        estado.tela = "concurso";
        render();
      };
      app.appendChild(card);
    });
  }

  function telaConcurso() {
    const c = DATA.concursos.find((item) => item.id === estado.concursoId);
    if (!c) {
      estado.tela = "catalogo";
      telaCatalogo();
      return;
    }
    const cargos = (c.cargos || []).map((x) => `${x.nome}${x.escolaridade ? " (" + (ESCOLARIDADES[x.escolaridade] || x.escolaridade) + ")" : ""}`).join(", ");
    const materias = DATA.materias.map((m) => m.nome).join(", ");
    app.innerHTML = `
      <section class="cartao">
        <p class="pill">${texto(situacaoLabel(situacaoDoConcurso(c)))}</p>
        <h1>${texto(c.orgao)}</h1>
        <p><strong>Cargos:</strong> ${texto(cargos)}</p>
        <p><strong>Banca:</strong> ${texto(c.banca)}</p>
        <p><strong>Situação:</strong> ${texto(situacaoLabel(situacaoDoConcurso(c)))}</p>
        <p><strong>Escolaridade:</strong> ${texto(escolaridadeLabel(c.escolaridades))}</p>
        <p><strong>Tipo:</strong> ${texto(tipoLabel(c.tipo))}</p>
        ${c.prazo ? `<p>${texto(c.prazo)}</p>` : ""}
        ${c.lotacao ? `<p class="muted">${texto(c.lotacao)}</p>` : ""}
        ${htmlAvisoEstadual(c)}
        ${c.aviso ? `<p class="aviso">${texto(c.aviso)}</p>` : ""}
        <p><a href="${texto(c.editalUrl)}" target="_blank" rel="noopener">Abrir site da banca</a></p>
        <h2>Matérias da trilha</h2>
        <p>${texto(materias)}</p>
        <p>A primeira versão não promete o edital inteiro.</p>
        <button class="btn" id="voltar-catalogo">Voltar aos concursos</button>
      </section>`;
    document.getElementById("voltar-catalogo").onclick = () => {
      estado.concursoId = null;
      estado.tela = "catalogo";
      render();
    };
  }

  function telaFiltros() {
    const f = estado.perfil.filtros;
    const bancasCatalogo = Array.from(new Set(DATA.concursos.map((c) => c.banca)));
    const bancasExtras = (f.banca || []).filter((b) => !bancasCatalogo.includes(b));
    app.innerHTML = `
      <section class="cartao cartao-jogo">
        <h1>Filtros</h1>
        <p>Os filtros se somam por E. Dentro do mesmo filtro, várias marcas somam por OU. A região continua valendo.</p>
        <label class="campo">Órgão <input id="orgao" type="text" value="${texto(f.orgao)}"></label>
        <label class="campo">Cargo <input id="cargo" type="text" value="${texto(f.cargo)}"></label>
        <div class="bloco-filtro"><h2>Esfera</h2><div class="linha" id="esfera"></div></div>
        <div class="bloco-filtro"><h2>Família</h2><div class="linha" id="familia"></div></div>
        <div class="bloco-filtro"><h2>Tipo</h2><div class="linha" id="tipo"></div></div>
        <div class="bloco-filtro">
          <h2>Banca</h2>
          <label class="campo">Nome da banca, se não estiver na lista
            <input id="banca-aberta" type="text" value="${texto(estado.bancaAberta)}" placeholder="Digite o nome da banca do edital">
          </label>
          <div class="linha">
            <button class="btn" type="button" id="incluir-banca">Incluir banca</button>
          </div>
          <div class="linha" id="banca"></div>
        </div>
        <div class="bloco-filtro"><h2>Matéria</h2><div class="linha" id="materia"></div></div>
        <div class="bloco-filtro"><h2>Modo de estudo</h2><div class="linha" id="modo"></div></div>
        <p class="muted">O modo não esconde concurso. Ele escolhe de onde saem as questões.</p>
        <button class="btn principal gigante" id="salvar">Salvar filtros</button>
      </section>`;
    function guardarCampos() {
      estado.perfil.filtros.orgao = document.getElementById("orgao").value;
      estado.perfil.filtros.cargo = document.getElementById("cargo").value;
      estado.bancaAberta = document.getElementById("banca-aberta").value;
    }
    function chips(alvo, opcoes, atuais, multi) {
      const box = document.getElementById(alvo);
      opcoes.forEach(([id, nome]) => {
        const b = document.createElement("button");
        b.type = "button";
        const marcado = multi ? atuais.includes(id) : atuais === id;
        b.className = "chip" + (marcado ? " marcado" : "");
        b.textContent = nome;
        b.onclick = () => {
          guardarCampos();
          if (multi) {
            estado.perfil.filtros[alvo] = atuais.includes(id) ? atuais.filter((x) => x !== id) : atuais.concat(id);
          } else {
            estado.perfil.filtros.modo = id;
          }
          render();
        };
        box.appendChild(b);
      });
    }
    chips("esfera", [["federal", "Federal"], ["estadual", "Estadual"], ["municipal", "Municipal"]], f.esfera || [], true);
    chips("familia", FAMILIAS, f.familia || [], true);
    chips("tipo", [["concurso", "Concurso"], ["processo_seletivo", "Processo seletivo"]], f.tipo || [], true);
    chips("banca", bancasCatalogo.concat(bancasExtras).map((b) => [b, b]), f.banca || [], true);
    chips("materia", DATA.materias.map((m) => [m.id, m.nome]), f.materia || [], true);
    chips("modo", [["licao", "Lição do dia"], ["revisao", "Revisão"], ["simulado", "Simulado"], ["assunto", "Por assunto"]], f.modo || "licao", false);
    document.getElementById("incluir-banca").onclick = () => {
      guardarCampos();
      const nome = estado.bancaAberta.trim();
      if (nome && !(estado.perfil.filtros.banca || []).includes(nome)) {
        estado.perfil.filtros.banca = (estado.perfil.filtros.banca || []).concat(nome);
      }
      estado.bancaAberta = "";
      render();
    };
    document.getElementById("salvar").onclick = () => {
      guardarCampos();
      const nome = estado.bancaAberta.trim();
      if (nome && !(estado.perfil.filtros.banca || []).includes(nome)) {
        estado.perfil.filtros.banca = (estado.perfil.filtros.banca || []).concat(nome);
      }
      estado.bancaAberta = "";
      salvar();
      const modo = estado.perfil.filtros.modo;
      if (modo === "revisao" || modo === "simulado" || modo === "licao") iniciarLicao(modo);
      else { estado.tela = "trilha"; render(); }
    };
  }

  function telaPerfil() {
    const r = estado.perfil.regiao;
    app.innerHTML = `
      <section class="cartao cartao-jogo inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>Perfil</h1>
        <p>${texto(estado.perfil.nome)}</p>
        <p class="muted">${texto(estado.usuario && estado.usuario.email ? estado.usuario.email : "")}</p>
        <p>${texto(nomeMunicipio(r.municipioId))} · São Paulo · ${texto(r.recorte)}</p>
        <div class="stats">
          <div class="stat fogo"><span>Ofensiva</span><strong>${estado.perfil.progresso.ofensiva}</strong></div>
          <div class="stat meta"><span>Lições</span><strong>${estado.perfil.progresso.licoes}</strong></div>
        </div>
        <p>Nacionais: ${r.verNacionais ? "sim" : "não"}. Outras cidades: ${r.verOutrasCidades ? "sim" : "não"}.</p>
        <p>Escolaridade: ${texto(escolaridadeLabel(r.escolaridade))}</p>
        <p class="aviso">${texto(avisoProgresso())} Trocar de região refaz o catálogo e não apaga as matérias.</p>
        <label class="campo">Nome ou apelido
          <input id="nome-perfil" type="text" maxlength="40" value="${texto(estado.perfil.nome)}">
        </label>
        <div class="acoes-inicio">
          <button class="btn principal gigante" id="trocar">Trocar região</button>
          <button class="btn" id="salvar-nome">Salvar nome</button>
          <button class="btn" id="sair">Sair</button>
        </div>
      </section>
      ${htmlLevarProgresso(true)}`;
    document.getElementById("salvar-nome").onclick = () => {
      const nome = document.getElementById("nome-perfil").value.trim();
      if (!nome) return;
      estado.perfil.nome = nome;
      estado.nomeRascunho = nome;
      salvar();
      render();
    };
    document.getElementById("trocar").onclick = () => {
      estado.rascunho = Object.assign(rascunhoPadrao(), estado.perfil.regiao, { familia: estado.perfil.filtros.familia || [], passo: 1 });
      estado.progressoGuardado = estado.perfil.progresso;
      estado.nomeRascunho = estado.perfil.nome;
      estado.perfil = null;
      estado.tela = "onboarding";
      render();
    };
    document.getElementById("sair").onclick = sairDaConta;
    ligarLevarProgresso();
  }

  async function sairDaConta() {
    clearTimeout(salvarRemotoTimer);
    if (estado.usuario && estado.perfil) await salvarRemoto();
    const sb = criarCliente();
    try {
      if (sb) await sb.auth.signOut({ scope: "local" });
    } catch (e) {
      /* a sessão local some mesmo se a rede falhar depois */
    }
    estado.usuario = null;
    estado.ocupadoAuth = false;
    estado.falhaCarga = false;
    estado.modoAuth = "entrar";
    estado.mensagemAuth = "";
    estado.erroAuth = false;
    limparEstudoDaTela();
    estado.tela = "entrar";
    render();
  }

  function htmlLevarProgresso(podeBaixar) {
    const pendente = estado.restauracaoPendente;
    const classeMsg = estado.erroProgresso ? "ruim" : "ok";
    return `
      <section class="cartao">
        <h2>Levar o progresso</h2>
        <p class="aviso">${texto(avisoProgresso())} O arquivo guarda nome, região, filtros e progresso.</p>
        ${podeBaixar ? `<p class="acoes-inicio"><button class="btn principal gigante" type="button" id="baixar-progresso">Baixar progresso</button></p>` : `<p class="muted">O download fica no perfil, depois que a região estiver pronta.</p>`}
        <label class="campo">Restaurar um arquivo da Concurseira
          <input id="arquivo-progresso" type="file" accept="application/json,.json">
        </label>
        <p class="muted">Restaurar substitui o progresso desta conta, depois da sua confirmação. A Concurseira só lê o arquivo; não executa o conteúdo.</p>
        <p id="msg-progresso" class="${classeMsg}">${texto(estado.mensagemProgresso || "")}</p>
        ${pendente ? `
          <div class="aviso" id="confirmar-restauracao">
            <p>Restaurar o arquivo de <strong>${texto(pendente.nome)}</strong> substitui o nome, a região, os filtros e o progresso desta conta.</p>
            <div class="linha">
              <button class="btn" type="button" id="cancelar-restauracao">Cancelar</button>
              <button class="btn principal" type="button" id="confirmar-restauracao-btn">Substituir progresso desta conta</button>
            </div>
          </div>` : ""}
      </section>`;
  }

  function opcoesProgresso() {
    return {
      municipios: estado.municipios,
      habilidades: DATA.habilidades.map((h) => h.id)
    };
  }

  function baixarProgresso() {
    const pacote = P.montarExportacao(estado.perfil);
    if (!pacote) {
      estado.erroProgresso = true;
      estado.mensagemProgresso = "Não foi possível montar o arquivo de progresso.";
      render();
      return;
    }
    const blob = new Blob([JSON.stringify(pacote, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "concurseira-progresso.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    estado.erroProgresso = false;
    estado.mensagemProgresso = "Arquivo baixado. Guarde-o para restaurar em outro navegador.";
    render();
  }

  function aplicarRestauracao() {
    const perfil = estado.restauracaoPendente;
    if (!perfil) return;
    estado.perfil = perfil;
    garantirProgresso(estado.perfil);
    estado.nomeRascunho = perfil.nome;
    estado.restauracaoPendente = null;
    estado.erroProgresso = false;
    estado.mensagemProgresso = "Progresso restaurado nesta conta.";
    estado.sessao = null;
    estado.tela = "inicio";
    salvar();
    render();
  }

  function ligarLevarProgresso() {
    const baixar = document.getElementById("baixar-progresso");
    if (baixar) baixar.onclick = baixarProgresso;
    const input = document.getElementById("arquivo-progresso");
    if (input) {
      input.onchange = () => {
        const arquivo = input.files && input.files[0];
        if (!arquivo) return;
        if (arquivo.size > P.TAMANHO_MAX) {
          estado.restauracaoPendente = null;
          estado.erroProgresso = true;
          estado.mensagemProgresso = "Este arquivo é grande demais para ser um progresso da Concurseira.";
          render();
          return;
        }
        const leitor = new FileReader();
        leitor.onload = () => {
          const lido = P.lerTexto(String(leitor.result || ""), opcoesProgresso());
          if (!lido.ok) {
            estado.restauracaoPendente = null;
            estado.erroProgresso = true;
            estado.mensagemProgresso = lido.erro;
          } else {
            estado.restauracaoPendente = lido.perfil;
            estado.erroProgresso = false;
            estado.mensagemProgresso = "";
          }
          render();
        };
        leitor.onerror = () => {
          estado.restauracaoPendente = null;
          estado.erroProgresso = true;
          estado.mensagemProgresso = "Não foi possível ler o arquivo.";
          render();
        };
        leitor.readAsText(arquivo);
      };
    }
    const cancelar = document.getElementById("cancelar-restauracao");
    if (cancelar) {
      cancelar.onclick = () => {
        estado.restauracaoPendente = null;
        estado.erroProgresso = false;
        estado.mensagemProgresso = "Restauração cancelada. O progresso desta conta continua igual.";
        render();
      };
    }
    const confirmar = document.getElementById("confirmar-restauracao-btn");
    if (confirmar) confirmar.onclick = aplicarRestauracao;
  }

  function questoesDaRevisao() {
    const banco = questoesDoRecorte();
    const ids = new Set(estado.perfil.progresso.erros || []);
    const escolhidas = [];
    const usadas = new Set();
    banco.forEach((q) => {
      if (ids.has(q.id) && !usadas.has(q.id)) {
        escolhidas.push(q);
        usadas.add(q.id);
      }
    });
    banco.forEach((q) => {
      if (habilidadeEhFraca(q.habilidade) && !usadas.has(q.id)) {
        escolhidas.push(q);
        usadas.add(q.id);
      }
    });
    return escolhidas.slice(0, 8);
  }

  function iniciarLicao(modo, habilidadeId) {
    let questoes = [];
    let ensino = null;
    let formatoSimulado = null;
    let avisoFormato = "";
    if (modo === "revisao") {
      questoes = questoesDaRevisao();
      if (!questoes.length) {
        estado.tela = "inicio";
        render();
        app.insertAdjacentHTML("afterbegin", `<section class="cartao"><p>Não há questão errada nem habilidade fraca neste recorte. Faça a lição do dia primeiro.</p></section>`);
        return;
      }
    } else if (modo === "simulado") {
      const bancas = filtrosAtuais().banca;
      const recorte = questoesDoRecorte();
      if (bancas.length) {
        const estilo = bancas[0];
        formatoSimulado = estilo === "Cebraspe" ? "certo_errado" : "multipla";
        avisoFormato = "Simulado no formato de " + formatoLabel(formatoSimulado) + ", pela banca marcada.";
      } else {
        formatoSimulado = formatoMaisComum(recorte);
        avisoFormato = "Nenhuma banca marcada. O simulado usa o formato mais comum deste recorte: " + formatoLabel(formatoSimulado) + ".";
      }
      const banco = preferirBanca(recorte).filter((q) => q.formato === formatoSimulado);
      questoes = banco.slice(0, 10);
      if (questoes.length < 10) {
        questoes = preferirBanca(recorte).slice(0, 10);
        formatoSimulado = "misto";
        avisoFormato += " Faltaram questões desse formato, então a série ficou mista.";
      }
    } else if (modo === "assunto") {
      questoes = questoesDoRecorte().filter((q) => q.habilidade === habilidadeId).slice(0, 4);
      ensino = DATA.habilidades.find((h) => h.id === habilidadeId);
    } else {
      const montada = montarLicao();
      if (montada.erro) {
        estado.tela = "inicio";
        render();
        app.insertAdjacentHTML("afterbegin", `<section class="cartao"><p>${texto(montada.erro)}</p><button class="btn" id="trilha-aviso">Abrir a trilha</button></section>`);
        document.getElementById("trilha-aviso").onclick = () => { estado.tela = "trilha"; render(); };
        return;
      }
      questoes = montada.questoes;
      ensino = montada.ensino;
    }
    estado.sessao = {
      modo,
      questoes,
      indice: 0,
      fase: modo === "simulado" ? "responder" : "comando",
      ensino,
      primeira: !!estado.perfil.primeiraLicao && modo === "licao",
      comandoLido: false,
      escolha: null,
      descartadas: [],
      resultados: [],
      retryFeito: {},
      inicio: Date.now(),
      formatoSimulado,
      avisoFormato,
      branco: false
    };
    estado.tela = "licao";
    render();
  }

  function questaoAtual() {
    return estado.sessao.questoes[estado.sessao.indice];
  }

  function alternativasDe(q) {
    if (q.formato === "certo_errado") return ["Certo", "Errado"];
    return q.alternativas;
  }

  function gabaritoTexto(q) {
    if (q.formato === "certo_errado") return q.gabarito;
    return q.alternativas[q.gabarito];
  }

  function marcarLoop(habilidadeId) {
    const h = estado.perfil.progresso.habilidades[habilidadeId];
    if (h) h.loop = true;
  }

  function telaLicao() {
    const s = estado.sessao;
    const q = questaoAtual();
    if (!q) { finalizar(); return; }
    const total = s.questoes.length;
    const pct = Math.round((s.indice / total) * 100);
    const estilo = DATA.estilosBanca[q.bancaEstilo] || ("Estilo " + q.bancaEstilo);
    let corpo = "";

    if (s.modo !== "simulado" && s.indice === 0 && s.fase === "comando" && s.ensino) {
      corpo += `<section class="cartao"><p class="pill">Habilidade</p><h1>${texto(s.ensino.nome)}</h1><p>${texto(s.ensino.ensino)}</p></section>`;
    }
    if (s.primeira && s.indice === 0 && s.fase === "comando") {
      corpo += `<section class="cartao"><p>Nesta primeira lição, toque no comando antes de responder. O caminho é: comando, estilo, resposta, eliminação, gabarito e explicação.</p></section>`;
    }

    corpo += `<section class="cartao">
      <div class="progresso"><span style="width:${pct}%"></span></div>
      <p class="muted">${s.modo === "simulado" ? "Simulado" : "Questão"} ${s.indice + 1} de ${total}${s.modo === "simulado" ? " · " + tempoDecorrido(s.inicio) : ""}</p>`;

    if (s.modo === "simulado" && s.fase !== "explicar") {
      corpo += `<p class="aviso">${texto(s.avisoFormato || "")} ${s.formatoSimulado === "certo_errado" || q.formato === "certo_errado" ? "No certo ou errado, erro anula acerto e branco vale zero." : "Simulado curto. Não é uma prova oficial inteira."}</p>`;
      corpo += `<div class="comando"><strong>Comando:</strong> ${texto(q.comando)}</div>`;
      corpo += `<p>${texto(q.enunciado)}</p>`;
      corpo += `<div id="alts"></div>`;
      corpo += `</section><div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao linha"><button class="btn" id="branco">Deixar em branco</button><button class="btn principal" id="proxima-sim" ${s.escolha == null && !s.branco ? "disabled" : ""}>Confirmar</button></div>`;
    } else if (s.fase === "comando") {
      corpo += `<div class="comando" id="comando"><strong>Comando:</strong> ${texto(q.comando)}</div>`;
      corpo += `<p>${texto(q.enunciado)}</p>`;
      corpo += `</section><div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao"><button class="btn principal gigante" id="li-comando">${s.primeira ? "Li o comando" : "Continuar"}</button></div>`;
    } else if (s.fase === "estilo") {
      corpo += `<div class="comando"><strong>Comando:</strong> ${texto(q.comando)}</div>`;
      corpo += `<p class="estilo">${texto(estilo)}</p>`;
      corpo += `<p>${texto(q.enunciado)}</p>`;
      corpo += `</section><div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao"><button class="btn principal gigante" id="ir-responder">Responder</button></div>`;
    } else if (s.fase === "responder" || s.fase === "eliminar") {
      corpo += `<div class="comando"><strong>Comando:</strong> ${texto(q.comando)}</div>`;
      corpo += `<p class="estilo">${texto(estilo)}</p>`;
      if (q.formato === "certo_errado") corpo += `<p class="aviso">No treino de certo ou errado, chutar tem custo quando o edital desconta o erro.</p>`;
      corpo += `<p>${texto(q.enunciado)}</p><div id="alts"></div>`;
      if (q.formato === "multipla") corpo += `<p class="muted">Toque de novo numa alternativa para descartá-la. Isso é opcional e não muda a nota.</p>`;
      corpo += `</section><div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao"><button class="btn principal gigante" id="conferir" ${s.escolha == null ? "disabled" : ""}>Conferir</button></div>`;
    } else if (s.fase === "explicar") {
      const ultimo = s.resultados[s.resultados.length - 1];
      marcarLoop(q.habilidade);
      salvar();
      corpo += htmlFeedbackLicao(q, ultimo);
      corpo += htmlExplicacaoLicao(q, ultimo);
      corpo += `<div id="alts"></div>`;
      corpo += `</section><div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao"><button class="btn principal gigante" id="seguir">Seguir</button></div>`;
    } else {
      corpo += `</section>`;
    }
    app.innerHTML = corpo;

    montarAlternativas(q, s.fase === "explicar");

    const li = document.getElementById("li-comando");
    if (li) li.onclick = () => { s.comandoLido = true; s.fase = "estilo"; render(); };
    const ir = document.getElementById("ir-responder");
    if (ir) ir.onclick = () => { s.fase = "responder"; render(); };
    const conferir = document.getElementById("conferir");
    if (conferir) conferir.onclick = () => registrarResposta(false);
    const seguir = document.getElementById("seguir");
    if (seguir) seguir.onclick = avancar;
    const branco = document.getElementById("branco");
    if (branco) branco.onclick = () => { s.escolha = null; s.branco = true; registrarResposta(true); s.fase = "explicar"; render(); };
    const prox = document.getElementById("proxima-sim");
    if (prox) prox.onclick = confirmarSimulado;
    if (s.fase === "explicar") revelarFeedback();
    else {
      const ultimo = document.querySelector("#alts .alternativa:last-child") || document.querySelector("#app .cartao:last-of-type");
      liberarEspacoDaBarra(ultimo);
    }
  }

  function htmlFeedbackLicao(q, ultimo) {
    if (ultimo.acertou) {
      return `<div class="feedback ok" id="feedback-licao"><strong>Você acertou.</strong><span>Gabarito: ${texto(gabaritoTexto(q))}</span></div>`;
    }
    const marcada = escolhaTexto(q, ultimo.escolha, ultimo.branco);
    const ponto = /[.!?]$/.test(marcada) ? "" : ".";
    return `<div class="feedback ruim" id="feedback-licao"><strong>Você errou. Você marcou: ${texto(marcada)}${ponto}</strong><span>Gabarito: ${texto(gabaritoTexto(q))}</span></div>`;
  }

  function htmlExplicacaoLicao(q, ultimo) {
    let html = `<div class="explicacao-box" id="explicacao-licao"><p>${texto(q.explicacao.texto)}</p>`;
    if (q.lei) html += `<p class="muted">${texto(q.lei)}</p>`;
    html += `</div>`;
    return html;
  }

  function montarAlternativas(q, travadas) {
    const s = estado.sessao;
    const alts = document.getElementById("alts");
    if (!alts) return;
    alts.innerHTML = "";
    alternativasDe(q).forEach((alt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "alternativa";
      const letra = q.formato === "certo_errado" ? (alt === "Certo" ? "C" : "E") : String.fromCharCode(65 + i);
      b.innerHTML = `<span class="letra">${letra}</span><span class="alt-texto">${texto(alt)}</span>`;
      b.dataset.indice = String(i);
      if (travadas) b.disabled = true;
      else b.onclick = () => escolherAlternativa(i);
      alts.appendChild(b);
    });
    pintarAlternativas(travadas);
  }

  function valorAlternativa(q, i) {
    return q.formato === "certo_errado" ? alternativasDe(q)[i] : i;
  }

  function pintarAlternativas(travadas) {
    const s = estado.sessao;
    const q = questaoAtual();
    const alts = document.getElementById("alts");
    if (!s || !q || !alts) return;
    alts.querySelectorAll(".alternativa").forEach((b, i) => {
      const valor = valorAlternativa(q, i);
      b.classList.toggle("escolhida", s.escolha === valor && !travadas);
      b.classList.toggle("descartada", s.descartadas.includes(i));
      b.setAttribute("aria-pressed", s.escolha === valor ? "true" : "false");
      if (travadas) {
        const certo = q.formato === "certo_errado" ? alternativasDe(q)[i] === q.gabarito : i === q.gabarito;
        b.classList.toggle("certa", certo);
        b.classList.toggle("errada", !certo && s.escolha === valor);
        b.disabled = true;
      }
    });
    const conferir = document.getElementById("conferir");
    if (conferir) conferir.disabled = s.escolha == null;
    const prox = document.getElementById("proxima-sim");
    if (prox) prox.disabled = s.escolha == null && !s.branco;
  }

  function escolherAlternativa(i) {
    const s = estado.sessao;
    const q = questaoAtual();
    if (!s || !q || s.fase === "explicar") return;
    const valor = valorAlternativa(q, i);
    if (s.modo === "simulado") {
      s.escolha = valor;
      s.branco = false;
    } else if (s.fase === "eliminar" || s.fase === "responder") {
      if (s.escolha === valor && q.formato === "multipla") {
        if (!s.descartadas.includes(i)) s.descartadas.push(i);
        s.escolha = null;
      } else {
        s.escolha = valor;
        s.descartadas = s.descartadas.filter((x) => x !== i);
      }
    } else {
      return;
    }
    pintarAlternativas(false);
    const botao = document.querySelector('#alts .alternativa[data-indice="' + i + '"]');
    if (botao) {
      botao.classList.remove("toque");
      void botao.offsetWidth;
      botao.classList.add("toque");
    }
    const ultimo = document.querySelector("#alts .alternativa:last-child");
    liberarEspacoDaBarra(ultimo);
  }

  function barraAcoes() {
    return document.querySelector("#app .acoes-licao");
  }

  function liberarEspacoDaBarra(alvo) {
    const barra = barraAcoes();
    if (!barra || !alvo) return;
    const bar = barra.getBoundingClientRect();
    const box = alvo.getBoundingClientRect();
    if (box.bottom > bar.top - 10) window.scrollBy(0, box.bottom - bar.top + 16);
  }

  function revelarFeedback() {
    const alvo = document.getElementById("feedback-licao");
    if (alvo) alvo.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const explicacao = document.getElementById("explicacao-licao");
    liberarEspacoDaBarra(explicacao || alvo);
    const seguir = document.getElementById("seguir");
    if (seguir) seguir.focus({ preventScroll: true });
  }

  function mostrarFeedbackNoLugar() {
    const s = estado.sessao;
    const q = questaoAtual();
    const ultimo = s.resultados[s.resultados.length - 1];
    const cartao = app.querySelector(".cartao:last-of-type") || app.querySelector(".cartao");
    const alts = document.getElementById("alts");
    if (!cartao || !alts || !ultimo) {
      render();
      return;
    }
    marcarLoop(q.habilidade);
    salvar();
    if (!document.getElementById("feedback-licao")) {
      alts.insertAdjacentHTML("beforebegin", htmlFeedbackLicao(q, ultimo) + htmlExplicacaoLicao(q, ultimo));
    }
    pintarAlternativas(true);
    cartao.querySelectorAll(".muted").forEach((el) => {
      if (/descartá-la/.test(el.textContent)) el.remove();
    });
    let acoes = document.querySelector("#app .acoes-licao");
    if (!acoes) {
      cartao.insertAdjacentHTML("afterend", `<div class="acoes-licao-espaco" aria-hidden="true"></div><div class="acoes-licao"></div>`);
      acoes = document.querySelector("#app .acoes-licao");
    }
    if (acoes) {
      acoes.className = "acoes-licao";
      acoes.innerHTML = `<button class="btn principal gigante" id="seguir">Seguir</button>`;
      document.getElementById("seguir").onclick = avancar;
    }
    atualizarProgressoLicao();
    revelarFeedback();
  }

  function confirmarSimulado() {
    const s = estado.sessao;
    if (s.escolha == null && !s.branco) return;
    registrarResposta(s.branco);
    if (s.indice >= s.questoes.length - 1) {
      s.indice = 0;
      s.fase = "explicar";
      s.escolha = s.resultados[0] ? s.resultados[0].escolha : null;
      estado.tela = "licao";
      mostrarRevisaoSimulado();
    } else {
      s.indice += 1;
      s.escolha = null;
      s.branco = false;
      s.descartadas = [];
      render();
    }
  }

  function mostrarRevisaoSimulado() {
    const s = estado.sessao;
    s.fase = "explicar";
    s.escolha = s.resultados[s.indice] ? s.resultados[s.indice].escolha : null;
    render();
  }

  function tempoDecorrido(inicio) {
    const seg = Math.floor((Date.now() - inicio) / 1000);
    const m = String(Math.floor(seg / 60)).padStart(2, "0");
    const s = String(seg % 60).padStart(2, "0");
    return m + ":" + s;
  }

  function registrarResposta(emBranco) {
    const s = estado.sessao;
    const q = questaoAtual();
    if (s.modo !== "simulado" && s.escolha == null) return;
    const acertou = !emBranco && (q.formato === "certo_errado" ? s.escolha === q.gabarito : s.escolha === q.gabarito);
    s.resultados.push({ id: q.id, acertou, escolha: s.escolha, branco: !!emBranco, habilidade: q.habilidade });
    const h = estado.perfil.progresso.habilidades[q.habilidade];
    h.vistas += 1;
    if (acertou) h.acertos += 1;
    else {
      h.erros += 1;
      if (!estado.perfil.progresso.erros.includes(q.id)) estado.perfil.progresso.erros.push(q.id);
    }
    if (acertou) estado.perfil.progresso.erros = estado.perfil.progresso.erros.filter((id) => id !== q.id);
    salvar();
    if (s.modo !== "simulado") {
      s.fase = "explicar";
      mostrarFeedbackNoLugar();
    }
  }

  function avancar() {
    const s = estado.sessao;
    const ultimo = s.resultados[s.resultados.length - 1];
    if (s.modo !== "simulado" && ultimo && !ultimo.acertou && !s.retryFeito[ultimo.habilidade]) {
      const outra = questoesDoRecorte().find((q) => q.habilidade === ultimo.habilidade && q.id !== ultimo.id && !s.questoes.some((x) => x.id === q.id));
      if (outra) {
        s.retryFeito[ultimo.habilidade] = true;
        s.questoes.splice(s.indice + 1, 0, outra);
      }
    }
    if (s.indice >= s.questoes.length - 1) {
      finalizar();
      return;
    }
    s.indice += 1;
    s.fase = s.modo === "simulado" ? "explicar" : "comando";
    s.escolha = s.modo === "simulado" && s.resultados[s.indice] ? s.resultados[s.indice].escolha : null;
    s.descartadas = [];
    s.branco = false;
    render();
  }

  function finalizar() {
    const s = estado.sessao;
    const p = estado.perfil.progresso;
    if (s.modo === "licao") {
      const hoje = hojeSP();
      if (p.ultimaLicao !== hoje) {
        p.ofensiva = p.ultimaLicao === ontemSP() ? p.ofensiva + 1 : 1;
        p.ultimaLicao = hoje;
        p.licoes += 1;
      }
      estado.perfil.primeiraLicao = false;
      salvar();
      estado.festaHoje = { ofensiva: p.ofensiva, licoes: p.licoes };
    }
    estado.tela = "fim";
    render();
  }

  function telaFim() {
    const s = estado.sessao;
    const acertos = s.resultados.filter((r) => r.acertou).length;
    const erros = s.resultados.filter((r) => !r.acertou);
    let nota = acertos + " de " + s.resultados.length;
    if (s.modo === "simulado" && (s.formatoSimulado === "certo_errado" || s.questoes.every((q) => q.formato === "certo_errado"))) {
      const pontos = s.resultados.reduce((acc, r) => acc + (r.branco ? 0 : r.acertou ? 1 : -1), 0);
      nota = pontos + " pontos (acerto +1, erro −1, branco 0)";
    }
    const pior = erros[0] ? DATA.questoes.find((q) => q.id === erros[0].id) : null;
    const formatoFim = s.modo === "simulado" && s.avisoFormato ? `<p>${texto(s.avisoFormato)}</p>` : "";
    app.innerHTML = `
      <section class="cartao inicio-jogo">
        ${htmlMascote("mascote-grande")}
        <h1>${s.modo === "simulado" ? "Fim do simulado" : "Lição concluída"}</h1>
        ${s.modo === "licao" ? `<p class="ok">Ofensiva: ${estado.perfil.progresso.ofensiva} ${estado.perfil.progresso.ofensiva === 1 ? "dia" : "dias"}. Meta de hoje: feita.</p>` : ""}
        ${formatoFim}
        <p>${texto(nota)}</p>
        <p>${pior ? "O erro mais importante: " + texto(pior.explicacao.texto) : "Nenhum erro nesta série."}</p>
        <p class="muted">${erros.length ? "A revisão dos próximos dias traz as questões erradas e as habilidades fracas." : "A revisão usa erros e habilidades com taxa de acerto abaixo de 70%."}</p>
        <button class="btn principal gigante" id="voltar-inicio">Voltar ao início</button>
      </section>`;
    document.getElementById("voltar-inicio").onclick = () => { estado.sessao = null; estado.tela = "inicio"; render(); };
  }

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    estado.tela = btn.dataset.tela;
    estado.sessao = null;
    estado.concursoId = null;
    if (estado.tela !== "inicio") estado.festaHoje = null;
    window.scrollTo(0, 0);
    render();
  });

  function campoDeTextoAtivo(alvo) {
    if (!alvo) return false;
    const tag = alvo.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || alvo.isContentEditable;
  }

  function cliqueSePuder(id) {
    const btn = document.getElementById(id);
    if (btn && !btn.disabled) btn.click();
  }

  document.addEventListener("keydown", (e) => {
    if (campoDeTextoAtivo(e.target)) return;
    if (estado.tela !== "licao" || !estado.sessao) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const s = estado.sessao;
    const q = questaoAtual();
    if (!q) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (s.fase === "comando") cliqueSePuder("li-comando");
      else if (s.fase === "estilo") cliqueSePuder("ir-responder");
      else if (s.modo === "simulado" && s.fase !== "explicar") cliqueSePuder("proxima-sim");
      else if (s.fase === "responder" || s.fase === "eliminar") cliqueSePuder("conferir");
      else if (s.fase === "explicar") cliqueSePuder("seguir");
      return;
    }
    const n = Number(e.key);
    if (!n || n < 1) return;
    if (s.fase !== "responder" && s.fase !== "eliminar" && !(s.modo === "simulado" && s.fase !== "explicar")) return;
    const total = alternativasDe(q).length;
    if (n > total) return;
    e.preventDefault();
    escolherAlternativa(n - 1);
  });

  async function iniciarSessao() {
    const sb = criarCliente();
    if (!sb) {
      estado.erroAuth = true;
      estado.mensagemAuth = "Não foi possível carregar o serviço de contas. Confira a conexão e tente de novo.";
      estado.tela = "entrar";
      render();
      return;
    }
    try {
      const { data, error } = await sb.auth.getUser();
      if (error && C.ehFalhaDeRede(error)) {
        estado.erroAuth = true;
        estado.mensagemAuth = C.mensagemAuth(error, "sessao");
        estado.tela = "entrar";
        render();
        return;
      }
      if (data && data.user) {
        await entrarComUsuario(data.user);
        return;
      }
    } catch (e) {
      estado.erroAuth = true;
      estado.mensagemAuth = C.mensagemAuth(e, "sessao");
    }
    estado.usuario = null;
    limparEstudoDaTela();
    estado.tela = "entrar";
    render();
  }

  fetch("js/municipios.json")
    .then((r) => r.json())
    .then((lista) => {
      estado.municipios = lista;
      return iniciarSessao();
    })
    .catch(() => {
      app.innerHTML = `<section class="cartao"><p>Não foi possível carregar a lista de municípios.</p></section>`;
    });
})();
