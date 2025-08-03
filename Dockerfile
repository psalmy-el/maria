FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install -g nodemon && npm install  # Install nodemon globally + project deps
COPY . .
EXPOSE 5000
CMD ["nodemon", "src/utils/app.js"]  # Explicit path to app.js