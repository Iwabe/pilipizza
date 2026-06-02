FROM nginx:alpine

# Copie des fichiers statiques du site vers le répertoire public d'Nginx
COPY . /usr/share/nginx/html

# Exposition du port standard de communication HTTP
EXPOSE 80
