FROM php:8.5-fpm

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY --from=mlocati/php-extension-installer:2 /usr/bin/install-php-extensions /usr/local/bin/

RUN apt-get update \
    && apt-get install -y --no-install-recommends git unzip \
    && rm -rf /var/lib/apt/lists/* \
    && install-php-extensions intl pcntl pdo_pgsql zip

COPY docker/php/php.ini /usr/local/etc/php/conf.d/99-app.ini

# Mesmo UID/GID do host, para os arquivos gerados no container não ficarem como root
ARG UID=1000
ARG GID=1000
RUN groupadd --non-unique --gid ${GID} app \
    && useradd --non-unique --uid ${UID} --gid ${GID} --create-home app

WORKDIR /var/www/html
USER app
