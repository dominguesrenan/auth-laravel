## Auth - Laravel + Front

Este é um projeto com o **backend API Laravel** e o **frontend HTML + CSS + JS vanilla**, estruturado como um template/ferramenta para desenvolvimento de aplicações web com autenticação API-first. O projeto implementa uma arquitetura full-stack com separação entre frontend e backend.

### Arquitetura e Stack Tecnológico

**Backend:**
- **Laravel 11** (framework PHP)
- **Laravel Sanctum** (autenticação SPA/API)
- **MySQL 8.0** (banco de dados)
- **Composer** (gerenciamento de dependências PHP)

**Frontend:**
- **HTML5/CSS3/JavaScript** vanilla
- **Design System** com variáveis CSS
- **Font Awesome** (ícones)
- **Inter** e **Fira Code** (tipografia)

**Infraestrutura:**
- **Docker & Docker Compose** (containerização)
- **Nginx** (servidor web)
- **Arquitetura de microsserviços** (containers separados)

### Backend Laravel

#### Estrutura do Framework
```
backend/
├── app/
│   ├── Http/Controllers/    # Controllers da aplicação
│   ├── Models/              # Modelos Eloquent
│   ├── Providers/           # Service Providers
│   └── Http/Middleware/     # Middlewares
├── config/                  # Configurações
├── database/
│   ├── migrations/          # Migrações do banco
│   └── seeders/             # Seeds para dados iniciais
├── routes/                  # Definição de rotas
└── resources/               # Views e assets
```

#### Sistema de Autenticação (Sanctum)
- **API-first**: Todas as rotas são API
- **Token-based authentication**: Usa Bearer tokens
- **4 endpoints principais**:
  - `POST /api/register` - Registro de usuários
  - `POST /api/login` - Login com credenciais
  - `GET /api/user-auth` - Dados do usuário autenticado
  - `POST /api/logout` - Invalidação do token

#### Modelos e Relacionamentos
- **User**: Sistema de usuários com hierarquia (manager_id)
- **Role**: Sistema de roles (admin, manager, user)
- **Permission**: Sistema de permissões
- **RateLimit**: Controle de taxa de requisições por usuário/IP

**Relacionamentos implementados:**
- Usuários ↔ Roles (muitos-para-muitos)
- Roles ↔ Permissions (muitos-para-muitos)
- Usuários com hierarquia (self-referencing com manager_id)

### Banco de Dados - Migrações e Seeds

#### Tabelas Principais:
1. **users** - Usuários do sistema
2. **roles** - Papéis/roles
3. **permissions** - Permissões
4. **role_permission** - Relacionamento roles-permissions
5. **user_role** - Relacionamento users-roles
6. **rate_limits** - Controle de rate limiting
7. **personal_access_tokens** - Tokens do Sanctum

#### Dados Iniciais (Seeds):
- **Admin**: admin@admin.com / admin123
- **Manager**: manager@admin.com / manager123 (reporta ao admin)
- **User**: user@admin.com / user123 (reporta ao admin)

### Frontend - Interface Moderna

#### Design System
- **Paleta de cores**: Sistema de cores com variáveis CSS
- **Tipografia**: Inter (UI) + Fira Code (código)
- **Componentes**: Cards, botões, formulários responsivos
- **Animações**: Transições suaves, hover effects

#### Funcionalidades da Interface:
- **3-step workflow**: Register → Login → Test API
- **Interface responsiva**: Mobile-first design
- **Documentação integrada**: Página de API docs
- **Dados de teste**: Botão "Demo" para preenchimento automático
- **Real-time status**: Indicador de autenticação

### API Endpoints Disponíveis

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| POST | `/api/register` | Registrar usuário | ❌ |
| POST | `/api/login` | Fazer login | ❌ |
| GET | `/api/user-auth` | Dados do usuário | ✅ Bearer Token |
| POST | `/api/logout` | Fazer logout | ✅ Bearer Token |
| GET | `/api/user` | Endpoint padrão Sanctum | ✅ Bearer Token |

### Docker e Deployment

#### Arquitetura de Containers:
- **frontend**: Container Nginx servindo HTML/CSS/JS
- **backend**: Container PHP-FPM com Laravel
- **nginx**: Proxy reverso e load balancer
- **mysql**: Banco de dados MySQL 8.0

#### Configuração de Rede:
- **Portas expostas**:
  - Frontend: `3000`
  - Backend/API: `8000` 
  - MySQL: `3306`
- **Network**: Bridge isolada para comunicação
- **Volumes**: Persistência de dados MySQL

#### Variáveis de Ambiente:
```bash
# CORS configurado para frontend
SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost:8000
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000
```

### Recursos de Desenvolvimento

#### Scripts e Comandos:
```bash
# Setup inicial
docker-compose up --build -d
docker-compose exec backend composer install
docker-compose exec backend php artisan migrate:fresh --seed

# Desenvolvimento
docker-compose exec backend php artisan serve
```

#### Logs e Debugging:
- Logs em tempo real: `docker-compose logs -f [service]`
- Access container: `docker-compose exec [service] bash`
- Database access: `docker exec -it mysql mysql -ularavel -psecret`

### Casos de Uso

Este projeto é ideal para:
- **APIs REST** com autenticação
- **Aplicações SPA** (Single Page Applications)  
- **Sistemas com hierarquia** (admin/manager/user)
- **Projetos que precisam** de role-based permissions
- **Templates** para desenvolvimento Laravel
- **Ambientes de desenvolvimento** padronizados com Docker

### Conclusão

Esta estrutura serve para desenvolvimento de aplicações web. A combinação de Laravel Sanctum, design system, documentação e containerização Docker o torna uma ferramenta para desenvolvedores que buscam iniciar projetos com boas práticas.

---

## Desenvolvido por

[**Renan Domingues**](https://www.linkedin.com/in/renan-domingues-4808b2172/)  
👨‍💻 Desenvolvedor Full Stack

[![GitHub](https://img.shields.io/badge/-Renan%20Domingues-181717?style=flat-square&logo=github&logoColor=white&link=https://github.com/dominguesrenan)](https://github.com/dominguesrenan)
[![LinkedIn](https://img.shields.io/badge/-Renan%20Domingues-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/renan-domingues-4808b2172/)](https://www.linkedin.com/in/renan-domingues-4808b2172/)