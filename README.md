# Concurseira

Primeira versão de um app de estudo diário para concursos, com recorte em São Paulo.

A estudante entra ou cria uma conta com e-mail e senha. A conta guarda o estudo. O arquivo JSON continua útil como cópia. No perfil, ela baixa um JSON com nome, região, filtros e progresso, e pode restaurar esse arquivo depois da confirmação. Arquivo sem a estrutura da Concurseira é recusado. Ela informa um nome ou apelido e escolhe município, capital ou interior, escolaridade e se quer ver concursos nacionais. Na lição, a tela mostra a questão e as alternativas. O estilo da banca, o gabarito e a explicação aparecem depois de Conferir.

O catálogo é pequeno e manual. Ele não lista todos os concursos do estado. As datas e os prazos em `js/data.js` envelhecem. As questões desta versão são originais.

O repositório público está em https://github.com/bkarln/concurseira. O site publicado fica em https://bkarln.github.io/concurseira/. Para hospedar no GitHub Pages, em Settings → Pages escolha a branch `main` e a pasta `/ (root)`.

O código está sob a licença MIT. Veja [LICENSE](LICENSE). Para contribuir, leia [CONTRIBUTING.md](CONTRIBUTING.md).

## Como rodar o app estático

Abra a pasta com um servidor estático, por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

Isso sobe as telas. Os três testes também rodam sem Supabase. A área de estudo pede login. Com o backend original pausado, entrar e gravar progresso na nuvem falham até você apontar o app para um projeto seu.

## Backend original

O site em GitHub Pages ainda aponta para o projeto Supabase original da Concurseira. Esse projeto está **pausado**. Login e progresso na nuvem não funcionam nesse backend enquanto ele permanecer pausado.

A URL e a chave publicável desse projeto continuam em `js/app.js` como padrão do site publicado. A chave publicável é feita para o navegador. Não coloque no repositório a chave `service_role`, a chave secreta, senha nem arquivo `.env`.

## Montar o seu próprio Supabase

Quem quiser login e progresso na nuvem usa um projeto próprio. Não é preciso o projeto original.

### 1. Criar o projeto

1. Entre em [https://supabase.com](https://supabase.com) e crie um projeto.
2. Em **Authentication → Providers → Email**, deixe o login por e-mail ligado e mantenha a confirmação de e-mail ligada. A Concurseira exige confirmar o e-mail antes de entrar.
3. Em **Authentication → URL Configuration**, coloque o endereço em que o app vai abrir. Para o servidor local acima, use `http://localhost:8080`. Se for publicar em outro GitHub Pages, use esse endereço também.
4. Em **Project Settings → API**, copie a **Project URL** e a chave **publishable** (em projetos mais antigos, a chave `anon` / `public`). Não copie a chave secreta.

### 2. Aplicar as duas migrações

No painel do projeto, abra o **SQL Editor** e rode os arquivos nesta ordem, um de cada vez:

1. `supabase/migrations/20261228235849_progresso_estudo.sql` — cria a tabela `public.progresso_estudo`, as permissões e as regras de linha.
2. `supabase/migrations/20261228235908_progresso_estudo_grants.sql` — tira permissões extras de `authenticated` e de `anon`.

Cada arquivo precisa terminar sem erro. A tabela guarda um JSON de progresso por conta. A segurança de linha limita cada pessoa à própria linha.

### 3. Colocar a URL e a chave publicável no app

Em `js/app.js`, no começo do arquivo, troque as duas constantes pelo projeto que você criou:

```javascript
const SUPABASE_URL = "https://SEU-PROJETO.supabase.co";
const SUPABASE_CHAVE = "sua-chave-publishable";
```

Salve, recarregue o app e crie uma conta. Abra o e-mail de confirmação e só então entre com o mesmo e-mail e a senha. Sem essa confirmação, o login é recusado.

Para voltar o padrão do site publicado, restaure as duas linhas originais de `js/app.js`. Não é necessário colar esses valores neste README.

## Testes

```bash
node test/filters.test.js
node test/progresso.test.js
node test/conta.test.js
```
