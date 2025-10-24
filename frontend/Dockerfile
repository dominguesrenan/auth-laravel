FROM nginx:alpine

# Copiar arquivos estáticos para o diretório do nginx
COPY . /usr/share/nginx/html

# Copiar configuração customizada do nginx (opcional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Definir permissões
RUN chmod -R 755 /usr/share/nginx/html

# Expor porta
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]