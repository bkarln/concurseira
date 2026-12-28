# Concurseira

Primeira versão de um app de estudo diário para concursos, com recorte em São Paulo.

A estudante informa um nome ou apelido. O progresso fica neste navegador. Ela escolhe município, capital ou interior, escolaridade e se quer ver concursos nacionais. A lição do dia ensina o caminho da questão: comando, estilo da banca, resposta, eliminação, gabarito e explicação.

O catálogo é pequeno e manual. Ele não lista todos os concursos do estado. As questões desta versão são originais.

## Como rodar

Abra a pasta com um servidor estático, por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Testes

```bash
node test/filters.test.js
```
