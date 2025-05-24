# SIEG - Sistema Integrado Égide

> Projeto social de tecnologia para gestão de atendimentos a famílias em situação de vulnerabilidade

## 🌟 Sobre o Projeto

O SIEG (Sistema Integrado Égide) é um sistema desenvolvido com o objetivo de apoiar a ONG Égide no gerenciamento do atendimento prestado a famílias em situação de vulnerabilidade social. Trata-se de uma iniciativa social e voluntária, desenvolvida com tecnologias modernas e escaláveis, visando facilitar o processo de recadastramento, acompanhamento social e registro de evolução de famílias atendidas.

Este projeto também tem como objetivo integrar o meu portfólio pessoal, demonstrando competências em arquitetura fullstack, com foco em soluções sociais.

## 🚀 Tecnologias Utilizadas

### Backend (API):

* NestJS (v11)
* TypeORM
* PostgreSQL (ou MySQL)
* Docker (ambiente de desenvolvimento)

### Frontend:

* Next.js (v14)
* TypeScript
* TailwindCSS
* React Hook Form + Zod

### Outras ferramentas:

* Swagger para documentação da API
* ESLint + Prettier
* Docker Compose para infraestrutura local
* UXPilot para prototipagem das telas

## 🏢 Funcionalidades principais

* Cadastro e listagem de famílias
* Cadastro de crianças/adolescentes vinculados
* Registro da situação social
* Upload de documentos (RG, CPF, laudos, etc.)
* Anotações sociais e psicológicas
* Controle de acesso por perfil:

  * Administrador
  * Assistente Social
  * Psicólogo

## 🔐 Perfis de Acesso

Cada usuário tem acesso a funcionalidades distintas, com base em seu papel:

| Perfil            | Permissão                                                               |
| ----------------- | ----------------------------------------------------------------------- |
| Administrador     | Geraência de usuários, visualização completa dos dados                  |
| Assistente Social | Cadastro e edição de famílias, anotações sociais, uploads de documentos |
| Psicólogo         | Visualiza cadastros e escreve anotações psicológicas                    |

## 📂 Estrutura do Repositório

```
/sieg
├── backend/             # Projeto NestJS (API)
│   ├── src/
│   └── ...
├── frontend/            # Projeto NextJS (interface)
│   ├── src/
│   └── ...
├── docker-compose.yml   # Banco de dados PostgreSQL/MySQL
├── .env                 # Variáveis de ambiente
└── README.md            # Este arquivo
```

## 📝 Como rodar localmente

1. Clone este repositório

```bash
git clone https://github.com/seu-usuario/sieg.git
```

2. Suba o banco de dados com Docker

```bash
cd sieg
docker-compose up -d
```

3. Configure as variáveis de ambiente
   Crie um arquivo `.env` em backend/ e frontend/ com as chaves adequadas (exemplo em `.env.example`)

4. Rode o backend

```bash
cd backend
npm install
npm run start:dev
```

5. Rode o frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse em [http://localhost:3000](http://localhost:3000)

## 🌟 Contribuição social

Este projeto é uma doação pessoal de tempo, conhecimento e tecnologia para fortalecer o trabalho da ONG Égide no acolhimento e organização dos atendimentos sociais.

Caso tenha interesse em contribuir com o código, melhorias ou ajuda operacional, sinta-se à vontade para abrir issues ou pull requests.

## 🚀 Autor

Projeto idealizado e desenvolvido por Mauricio Oliveira (@seu-github), com foco em soluções sociais baseadas em software livre e tecnologias modernas.
