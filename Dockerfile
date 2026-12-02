FROM docker.m.daocloud.io/library/node:24-alpine
WORKDIR /app
COPY package.json server.mjs data.mjs ./
COPY public ./public
USER node
EXPOSE 8080
CMD ["node", "server.mjs"]
