# frontend/Dockerfile
FROM node:20

WORKDIR /app

# Copier seulement les fichiers package.json pour installer les dépendances
COPY package*.json ./

# Installer Angular CLI globalement et les dépendances
RUN npm install --legacy-peer-deps
RUN npm install -g @angular/cli@latest

# Copier le reste du code
COPY . .

EXPOSE 4200

# Commande pour lancer le serveur Angular
CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "4200"]
