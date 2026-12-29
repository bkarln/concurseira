# Como contribuir

Obrigado por querer ajudar a Concurseira. Este guia cobre o ambiente local, os testes e o que um pull request precisa trazer.

## Rodar localmente

A Concurseira é um site estático. Não há instalação de pacotes. Na pasta do repositório:

```bash
python3 -m http.server 8080
```

Abra `http://localhost:8080`.

Os testes abaixo não precisam de conta nem de Supabase. A tela de estudo, porém, pede login. O backend original está pausado. Para entrar e gravar progresso, monte o seu próprio projeto Supabase, como descrito no [README](README.md).

## Testes

Rode os três arquivos, um de cada vez:

```bash
node test/filters.test.js
node test/progresso.test.js
node test/conta.test.js
```

Cada um imprime `ok` e um resumo curto. Se algum `assert` falhar, o processo termina com erro.

## Catálogo e datas

As datas, prazos e situações dos concursos ficam em `js/data.js`. Esse catálogo é pequeno, manual e envelhece: inscrição fecha, prova acontece, edital muda. Ao atualizar um concurso, confira a página da banca, ajuste `situacao`, `prazo`, `prazoFim` quando existir, e `conferidoEm`. Atualize também `conferidoEm` e `avisoCatalogo` no topo do arquivo.

## O que um pull request deve incluir

- Uma descrição em português do que mudou e por quê.
- Os três testes rodados, com o resultado.
- Se a mudança for de tela, o que foi conferido no navegador.
- Se o catálogo mudou, a fonte conferida e a data em `conferidoEm`.
- Nenhum segredo: chave `service_role`, chave secreta, senha, `.env` ou dado de estudante. A chave publicável do Supabase pode ficar no navegador; a chave secreta não entra no repositório.
- Sem arquivos de editor (`.cursor/`), sem marca de gerador e sem restos de modelo.

Abra o pull request contra `main`.
