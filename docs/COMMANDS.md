## Comandos do container

```bash
# Aplicar todas as permissões
sudo chmod -R 777 ~/auth-laravel

# Iniciar os containers
docker-compose up --build -d

# Reconstruir e iniciar os containers
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

## Docker

Em caso de erros com algum container ou conflito:

### Remover todos os containers, images, volumes e networks:

```bash
# Parar todos os containers
docker stop $(docker ps -a -q)

# Remover todos os containers
docker rm $(docker ps -a -q)

# Remover todos os images
docker rmi $(docker images -q)

# Remover todos os volumes
docker volume rm $(docker volume ls -q)

# Remover todos os networks
docker network prune -f
```

### Parar os processos das portas:

```bash
# Porta 80 - Nginx
sudo lsof -ti :80 | xargs sudo kill

# Porta 3306 - MySQL
sudo lsof -ti :3306 | xargs sudo kill
```

---

## Desenvolvido por

[**Renan Domingues**](https://www.linkedin.com/in/renan-domingues-4808b2172/)  
👨‍💻 Desenvolvedor Full Stack

[![GitHub](https://img.shields.io/badge/-Renan%20Domingues-181717?style=flat-square&logo=github&logoColor=white&link=https://github.com/dominguesrenan)](https://github.com/dominguesrenan)
[![LinkedIn](https://img.shields.io/badge/-Renan%20Domingues-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/renan-domingues-4808b2172/)](https://www.linkedin.com/in/renan-domingues-4808b2172/)