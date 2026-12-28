# Concurseira

Primeira versão de um app de estudo diário para concursos, com recorte em São Paulo.

A estudante informa um nome ou apelido. Não há e-mail nem senha. O progresso continua neste navegador até ela baixar o arquivo. No perfil, ela baixa um JSON com nome, região, filtros e progresso. No perfil e na tela de conta, ela restaura esse arquivo; a restauração substitui o progresso deste navegador depois da confirmação. Arquivo sem a estrutura da Concurseira é recusado. Ela escolhe município, capital ou interior, escolaridade e se quer ver concursos nacionais. A lição do dia ensina o caminho da questão: comando, estilo da banca, resposta, eliminação, gabarito e explicação.

O catálogo é pequeno e manual. Ele não lista todos os concursos do estado. As questões desta versão são originais.

O repositório público está em https://github.com/bkarln/concurseira. Para hospedar no GitHub Pages, em Settings → Pages escolha a branch `main` e a pasta `/ (root)`. O endereço fica `https://bkarln.github.io/concurseira/`.

## Como rodar

Abra a pasta com um servidor estático, por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Testes

```bash
node test/filters.test.js
node test/progresso.test.js
```
