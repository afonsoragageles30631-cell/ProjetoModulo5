# A Minha Coleção de Livros 

## 1. Tema e Equipa
- **Tema:** Coleção de Livros (título, género e número de páginas)
- **Elementos do grupo e features:**
  - **Martim Peixe** — Feature A: Acrescentar (`POST /api/livros` e formulário no client)
  - **Afonso Ragageles** — Feature B: Explorar e apagar (`DELETE /api/livros/:id`, botão apagar, filtro por género e pesquisa por nome)

---

## 2. Como pôr a app a correr

Depois de fazer `git clone`, abre **dois terminais**:

**Terminal 1 (Backend):**
```bash
cd server
npm install
npm start
```
O servidor arranca em `http://localhost:3001`.

**Terminal 2 (Frontend):**
```bash
cd client
npm install
npm run dev
```
A aplicação abre no endereço indicado pelo Vite (ex.: `http://localhost:5173`).

---

## 3. API

### Exemplo de item
```json
{
  "id": 1,
  "name": "1984",
  "genre": "Ficção",
  "pages": 328
}
```

### Rotas
- **`GET /api/livros`**
  - Devolve a lista completa de livros em JSON.
  - **Status:** `200 OK`

- **`GET /api/livros/estatisticas`**
  - Devolve `{ total, porGenero, media }` com o total de livros, contagem por género e média de páginas.
  - **Status:** `200 OK`

- **`POST /api/livros`**
  - **Recebe:** `{ "name": "...", "genre": "...", "pages": 300 }`
  - Valida se `name` e `genre` estão preenchidos e se `pages >= 0`.
  - **Respostas:**
    - `201 Created` com o novo livro criado (incluindo `id`).
    - `400 Bad Request` com `{ "error": "Dados inválidos." }` se faltar algum campo ou `pages < 0`.

- **`DELETE /api/livros/:id`**
  - Remove o livro com o `id` indicado e grava no `livros.json`.
  - **Respostas:**
    - `204 No Content` se o livro existir e for apagado.
    - `404 Not Found` com `{ "error": "Livro não encontrado." }` se o `id` não existir.

---

## 4. Revisão do colega

### Revisão de Martim Peixe sobre a Feature B
A Feature B permite pesquisar livros pelo título, filtrar por género e apagar qualquer livro através do botão «Apagar» no componente `Item.jsx`. Quando o utilizador clica em apagar, o frontend envia um pedido `DELETE /api/livros/:id` para o servidor e só remove o livro da lista depois de receber confirmação (`204`), mostrando erro caso o servidor devolva `404`.
**Bem feito:** A sincronização entre o estado no React e o ficheiro `livros.json` no servidor garante que um item apagado não volta a aparecer após atualizar a página.
**O que mudava:** Adicionaria uma confirmação antes de apagar um livro para evitar remoções acidentais.

### Revisão de Afonso Ragageles sobre a Feature A
A Feature A permite adicionar novos livros à coleção através do formulário em `App.jsx`, enviando os dados (`name`, `genre`, `pages`) por `POST /api/livros` para o servidor. No backend, a rota valida se todos os campos estão preenchidos e se o número de páginas é válido, gera um `id` único, grava no `livros.json` com `save()` e devolve `201` com o novo item para atualizar a lista sem recarregar a página.
**Bem feito:** A validação no servidor devolve `400` com mensagem de erro clara e o formulário limpa os campos automaticamente após adicionar.
**O que mudava:** Separava o formulário num componente próprio (`Formulario.jsx`) para deixar o `App.jsx` ainda mais organizado.

---

## 5. Registo da semana
- **Dia 1:** Estrutura inicial do projeto, contrato da API e primeira ligação `GET` entre `server/` e `client/`. Bloqueio: *[preencher se houve]*. Resolução: *[preencher]*.
- **Dia 2:** Implementação das features (`POST` e `DELETE` + filtros e pesquisa) e alteração do tema para Coleção de Livros. Bloqueio: *[preencher se houve]*. Resolução: *[preencher]*.
- **Dia 3:** Revisão do código, simplificação e atualização do `README.md`.
