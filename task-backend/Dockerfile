FROM node:18

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build || npx tsc

EXPOSE 8080
CMD ["node", "dist/index.js"]
