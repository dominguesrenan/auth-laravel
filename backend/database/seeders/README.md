# Seeders do Banco de Dados

## RateLimitSeeder

O `RateLimitSeeder` é responsável por configurar os limites de taxa (rate limits) para diferentes tipos de usuários no sistema. Este seeder cria regras específicas para administradores, gerentes e usuários normais.

### Funcionalidades

1. **Limpeza Inicial**
   - Limpa todos os registros existentes na tabela `rate_limits` antes de inserir novos dados

2. **Configurações por Tipo de Usuário**

   #### Administrador
   - **Frontend**:
     - Sem limite de requisições (999999)
     - Janela de tempo: 60 segundos
   - **Curl/API**:
     - Sem limite de requisições
     - Janela de tempo: 60 segundos

   #### Gerente
   - **Frontend**:
     - Sem limite de requisições (999999)
     - Janela de tempo: 60 segundos
   - **Curl/API**:
     - Limite de 1 requisição
     - Janela de tempo: 60 segundos

   #### Usuários Normais
   - **Frontend**:
     - Sem limite de requisições (999999)
     - Janela de tempo: 60 segundos
   - **Curl/API**:
     - Limite de 1 requisição
     - Janela de tempo: 60 segundos

### Estrutura dos Dados

Cada registro de rate limit contém:
- `user_id`: ID do usuário
- `ip_address`: Endereço IP (padrão: 172.18.0.1 - IP do Docker)
- `endpoint`: Rota da API (/rate-limits ou /api/rate-limits)
- `request_type`: Tipo de requisição (frontend ou curl/API)
- `user_agent`: Agente do usuário (Navegador ou curl/API)
- `requests_count`: Contador de requisições (curl/API)
- `last_request_at`: Data/hora da última requisição
- `max_requests`: Número máximo de requisições permitidas (frontend)
- `time_window`: Janela de tempo em segundos

### Observações

- O seeder é executado automaticamente durante o processo de seed do banco de dados
- As configurações são específicas para cada tipo de usuário e tipo de requisição
- O IP padrão (172.18.0.1) é configurado para ambiente Docker
- Usuários normais e gerentes têm restrições mais rigorosas para requisições curl/API
- Administradores têm acesso irrestrito a todas as funcionalidades 