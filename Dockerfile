FROM node:20-alpine3.19

WORKDIR /app

COPY package*.json ./
RUN NODE_OPTIONS="--max-old-space-size=512" npm ci

COPY . .

EXPOSE 5000

CMD ["npm", "run", "start"]