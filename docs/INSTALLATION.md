# Instalação do projeto

Antes de iniciar a instalação, certifique-se de que você tem o **Docker** e o **Docker Compose** instalados no seu sistema.

## Aplicar todas as permissões

1. Leitura, escrita e execução:

```bash
sudo chmod -R 777 ~/auth-laravel
```

2. Copiar os arquivos de variaveis

```bash
cp backend/.env.example backend/.env
```

3. Execute o docker-compose

```bash
docker-compose up --build -d
```

## Reconstruir e iniciar os containers

```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

## Configuração do projeto

### Acessar conteiner - backend

1. Criar pastas:

```bash
sudo mkdir -p backend/storage/framework/{cache,sessions,views}
```

2. Comandos:

```bash
# Acessar o conteiner
docker-compose exec backend bash

# Dar as permissões
docker-compose exec --user root backend chown -R www-data:www-data /var/www/storage /var/www/bootstrap/cache 
docker-compose exec --user root backend chmod -R 775 /var/www/storage /var/www/bootstrap/cache

# Executar o composer install no backend
docker-compose exec backend composer install

# Gerar a chave da aplicação da variável APP_KEY do .env
docker-compose exec backend php artisan key:generate --force

# Migração das tabelas e dados iniciais
docker-compose exec backend php artisan migrate:fresh --seed

# Limpar cache - config - route - view - autoloading
docker-compose exec backend php artisan config:cache
docker-compose exec backend php artisan config:clear
docker-compose exec backend php artisan cache:clear
docker-compose exec backend php artisan route:clear
docker-compose exec backend php artisan view:clear
docker-compose exec backend composer dump-autoload

# Verificar Logs
docker-compose logs backend

# Verificar Logs em tempo real
docker-compose logs -f backend

# Verificar arquivos do conteiner
docker-compose exec backend ls -la /app/src/data/
```

#### Migrações e Seeds

1. Verificar o status das migrações para identificar quais ainda não foram migradas:

```bash
docker-compose exec backend php artisan migrate:status
```

2. Desfazer a última migração executada:

```bash
docker-compose exec backend php artisan migrate:rollback
```

3. Reexecutar todas as migrações desde o início:

```bash
docker-compose exec backend php artisan migrate:fresh
```

4. Listar todos os usuários da tabela `users`:

```bash
docker-compose exec backend php artisan tinker
App\Models\User::all();
```

#### Reiniciar o servidor Laravel

```bash
docker-compose exec backend php artisan serve
```

#### Dica extra:

Garantir permissões no projeto inteiro (caso o erro envolva outros arquivos também)

```bash
docker-compose exec backend ls -la /var/www/storage

docker-compose exec backend chown -R www-data:www-data /var/www/storage
docker-compose exec backend chmod -R 775 /var/www/storage
```

### Acessar conteiner - frontend

Após atualização/alteração no frontend, reinicie os containers para refletir as mudanças:

```bash
# Limpa cache e reinicia os containers
docker-compose restart frontend && docker-compose up --build -d frontend

# Verificar Logs
docker-compose logs frontend

# Verificar Logs em tempo real
docker-compose logs -f frontend
```

### Acessar conteiner - MySQL

- Criação do banco:

```bash
docker-compose exec mysql mysql -u root -p'secret' -e "CREATE DATABASE IF NOT EXISTS laravel; CREATE USER IF NOT EXISTS 'laravel'@'%' IDENTIFIED BY 'secret'; GRANT ALL PRIVILEGES ON laravel.* TO 'laravel'@'%'; FLUSH PRIVILEGES;"
```

1. Acessar o banco MySQL:

```bash
docker exec -it auth_laravel-mysql-1 mysql -ularavel -psecret
```

2. Listar os bancos:

```sql
show databases;
use laravel;
show tables;
```

3. Listar as linhas da tabela:

```sql
describe users;
```

4. Listar as tabelas:

```sql
select * from roles;
select * from role_permission;
select * from users;
select * from user_role;
select * from rate_limits;
select * from personal_access_tokens;
```

5. Limpar a tabela:

```sql
truncate users;
```

### Acessar conteiner - nginx

```bash
# Acessar o container nginx
docker-compose exec nginx bash
```

---

## Desenvolvido por

[**Renan Domingues**](https://www.linkedin.com/in/renan-domingues-4808b2172/)  
👨‍💻 Desenvolvedor Full Stack

[![GitHub](https://img.shields.io/badge/-Renan%20Domingues-181717?style=flat-square&logo=github&logoColor=white&link=https://github.com/dominguesrenan)](https://github.com/dominguesrenan)
[![LinkedIn](https://img.shields.io/badge/-Renan%20Domingues-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/renan-domingues-4808b2172/)](https://www.linkedin.com/in/renan-domingues-4808b2172/)