# API de Gerenciamento de Cursos

Este é um projeto de estudo que implementa uma API REST para gerenciamento de cursos e seus módulos. O projeto utiliza Node.js com TypeScript e Knex como query builder para demonstrar boas práticas de desenvolvimento backend.

## 🚀 Tecnologias

- Node.js
- TypeScript
- Express
- SQLite3
- Knex (Query Builder)

## 💻 Pré-requisitos

- Node.js instalado
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone [url-do-seu-repositorio]
cd [nome-do-diretorio]
```

2. Instale as dependências:
```bash
npm install
```

3. Execute as migrações do banco de dados:
```bash
npm run knex -- migrate:latest
```

4. Inicie o servidor:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

## 📚 Endpoints da API

### Cursos

#### Criar um curso
- **POST** `/courses`
```json
{
    "name": "Nome do Curso"
}
```

#### Listar todos os cursos
- **GET** `/courses`

#### Atualizar um curso
- **PUT** `/courses/:id`
```json
{
    "name": "Novo Nome do Curso"
}
```

#### Deletar um curso
- **DELETE** `/courses/:id`

### Módulos

#### Criar um módulo
- **POST** `/modules`
```json
{
    "name": "Nome do Módulo",
    "course_id": 1
}
```

#### Listar todos os módulos
- **GET** `/modules`

#### Listar módulos de um curso específico
- **GET** `/courses/:id/modules`

## 🗄️ Estrutura do Banco de Dados

### Tabela: courses
- `id` - Identificador único (auto-incremento)
- `name` - Nome do curso
- `created_at` - Data de criação

### Tabela: course_modules
- `id` - Identificador único (auto-incremento)
- `name` - Nome do módulo
- `course_id` - Referência ao curso

⌨️ com ❤️ por Talia Pacheco
