#FROM registry.faza.io/pwa/npm-ready:latest
FROM node:12-stretch-slim
ADD ./node_modules /code/
ADD node_modules.tar.xz /code/
WORKDIR /code
#RUN npm install
#CMD npm run build &&  npx local-web-server -d ./build --spa index.html  -p 3000 -z
EXPOSE 3000
EXPOSE 35729
CMD ["bash"]
