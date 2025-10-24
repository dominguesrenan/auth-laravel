FROM php:8.1-fpm

# Instalar dependências do sistema
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    zip \
    unzip \
    nodejs \
    npm

# Limpar cache
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Instalar extensões PHP
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip

# Instalar Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Definir diretório de trabalho
WORKDIR /var/www

# Copiar composer files
COPY composer.json composer.lock ./

# Instalar dependências do PHP
RUN composer install --no-scripts --no-autoloader

# Copiar código da aplicação
COPY . .

# Gerar autoloader
RUN composer dump-autoload --optimize

# Instalar dependências do Node.js (se houver)
RUN npm install

# Compilar assets (se houver)
RUN npm run build

# Definir permissões
RUN chown -R www-data:www-data storage bootstrap/cache
RUN chmod -R 755 storage bootstrap/cache

# Expor porta
EXPOSE 9000

CMD ["php-fpm"]