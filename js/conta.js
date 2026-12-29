(function (root) {
  const PREFIXO_LOCAL = "concurseira-v1:";

  function chaveLocal(userId) {
    if (typeof userId !== "string") return null;
    const id = userId.trim();
    if (!id || id.length > 80) return null;
    return PREFIXO_LOCAL + id;
  }

  function emailValido(email) {
    if (typeof email !== "string") return false;
    const limpo = email.trim();
    return limpo.length >= 5 && limpo.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpo);
  }

  function senhaValida(senha) {
    return typeof senha === "string" && senha.length >= 6 && senha.length <= 72;
  }

  function textoErro(erro) {
    if (!erro) return "";
    if (typeof erro === "string") return erro;
    return String(erro.message || erro.msg || erro.error_description || erro.error || "");
  }

  function codigoErro(erro) {
    if (!erro || typeof erro === "string") return "";
    return String(erro.code || erro.error_code || erro.status || "");
  }

  function ehFalhaDeRede(erro) {
    const msg = textoErro(erro).toLowerCase();
    const nome = erro && erro.name ? String(erro.name) : "";
    return nome === "TypeError" || /failed to fetch|networkerror|network request failed|load failed|fetch/.test(msg);
  }

  function mensagemAuth(erro, acao) {
    const codigo = codigoErro(erro).toLowerCase();
    const msg = textoErro(erro).toLowerCase();
    if (ehFalhaDeRede(erro) || codigo === "503" || codigo === "504") {
      return "Não foi possível falar com o servidor de contas. Confira a conexão e tente de novo.";
    }
    if (codigo === "email_not_confirmed" || /email not confirmed/.test(msg)) {
      return "Confirme o e-mail antes de entrar. Abra a mensagem que enviamos.";
    }
    if (codigo === "invalid_credentials" || /invalid login credentials/.test(msg)) {
      return "E-mail ou senha incorretos.";
    }
    if (codigo === "user_already_exists" || /already registered|already been registered/.test(msg)) {
      return "Esta conta já existe. Entre com o e-mail e a senha.";
    }
    if (codigo === "email_address_invalid" || /email address .* is invalid|unable to validate email/.test(msg)) {
      return "Informe um e-mail válido.";
    }
    if (codigo === "weak_password" || /password should be at least|password is known to be weak/.test(msg)) {
      return "A senha precisa ter pelo menos 6 caracteres.";
    }
    if (codigo === "over_email_send_rate_limit" || /rate limit|too many requests/.test(msg)) {
      return "Muitas tentativas agora. Espere um pouco e tente de novo.";
    }
    if (codigo === "signup_disabled" || /signups not allowed/.test(msg)) {
      return "Não foi possível criar a conta agora.";
    }
    if (acao === "criar") return "Não foi possível criar a conta. Tente de novo.";
    if (acao === "sessao") return "Não foi possível conferir a sessão. Tente de novo.";
    return "Não foi possível entrar. Tente de novo.";
  }

  function lerNuvem(dados, opcoes, progresso) {
    if (!progresso || typeof progresso.validar !== "function") {
      return { ok: false, erro: "Não foi possível ler o progresso da conta." };
    }
    if (dados == null) return { ok: true, perfil: null };
    const lido = progresso.validar(dados, opcoes || {});
    if (!lido.ok) return { ok: false, erro: "O progresso guardado nesta conta não pôde ser lido." };
    return lido;
  }

  const api = {
    PREFIXO_LOCAL: PREFIXO_LOCAL,
    chaveLocal: chaveLocal,
    emailValido: emailValido,
    senhaValida: senhaValida,
    ehFalhaDeRede: ehFalhaDeRede,
    mensagemAuth: mensagemAuth,
    lerNuvem: lerNuvem
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ConcurseiraConta = api;
})(typeof window !== "undefined" ? window : globalThis);
