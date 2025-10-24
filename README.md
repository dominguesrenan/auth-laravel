# Auth - Laravel + Front

<div align="center">

![Apresentação do Sistema WEB](docs/preview/preview.gif)

</div>

> [Apresentação do Sistema WEB](docs/preview/preview.gif)

Este é um projeto com o **backend API Laravel** e o **frontend HTML + CSS + JS vanilla**, estruturado como um template/ferramenta para desenvolvimento de aplicações web com autenticação API-first. O projeto implementa uma arquitetura full-stack com separação entre frontend e backend.

## Instalação

1. Clone o repositório **`git clone https://github.com/dominguesrenan/auth-laravel.git`**.
2. Copie **`.env.example`** para **`.env`** e configure suas variáveis de ambiente.
3. Inicie os containers **`docker-compose up --build -d`**.
4. Acesse o container backend **`docker-compose exec backend bash`**.
5. Execute **`composer install`** para instalar as dependências.
6. Execute **`php artisan key:generate --force`** para gerar a chave da aplicação.
7. Execute **`php artisan migrate:fresh --seed`** para executar as migrações.

Leia **[INSTALLATION.md](docs/INSTALLATION.md)** para mais informações sobre como instalar este projeto.

## Documentação

Dentro da pasta **[docs](docs)** contém arquivos para instruções do projeto. Por exemplo:

- [README.md](docs/README.md): Sobre o projeto.
- [TECHNOLOGIES.md](docs/TECHNOLOGIES.md): Tecnologias utilizadas.
- [INSTALLATION.md](docs/INSTALLATION.md): específicas para instalação e configuração do ambiente de desenvolvimento
- [COMMANDS.md](docs/COMMANDS.md): Comandos do container.

## Acessar a aplicação:

- **Backend Laravel:** http://localhost:8000
- **Frontend:** http://localhost:3000

## API de Autenticação

O projeto inclui um sistema de autenticação usando Laravel Sanctum. O frontend em `http://localhost:3000` permite testar todas as funcionalidades da API.

### Endpoints Disponíveis:

- **POST** `/api/register` - Registrar novo usuário
- **POST** `/api/login` - Fazer login
- **GET** `/api/user-auth` - Obter dados do usuário autenticado (requer token)
- **POST** `/api/logout` - Fazer logout (requer token)
- **GET** `/api/user` - Endpoint padrão do Sanctum (requer token)

### Exemplo de uso via API:

#### Registrar usuário:
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "12345678"
  }'
```

#### Fazer login:
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "12345678"
  }'
```

#### Acessar endpoint protegido:
```bash
curl -X GET http://localhost:8000/api/user-auth \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Casos de Uso

Este projeto é ideal para:
- **APIs REST** com autenticação
- **Aplicações SPA** (Single Page Applications)  
- **Sistemas com hierarquia** (admin/manager/user)
- **Projetos que precisam** de role-based permissions
- **Templates** para desenvolvimento Laravel
- **Ambientes de desenvolvimento** padronizados com Docker

---

## Desenvolvido por

[**Renan Domingues**](https://www.linkedin.com/in/renan-domingues-4808b2172/)  
👨‍💻 Desenvolvedor Full Stack

[![GitHub](https://img.shields.io/badge/-Renan%20Domingues-181717?style=flat-square&logo=github&logoColor=white&link=https://github.com/dominguesrenan)](https://github.com/dominguesrenan)
[![LinkedIn](https://img.shields.io/badge/-Renan%20Domingues-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/renan-domingues-4808b2172/)](https://www.linkedin.com/in/renan-domingues-4808b2172/)