#FROM registry.faza.io/pwa/npm-ready:latest
#FROM registry.faza.io/backoffice/packages as repo

#FROM registry.faza.io/node:12-stretch-slim as builder
FROM node:12-stretch-slim as builder
ADD . /code
WORKDIR /code
ENV REACT_APP_API_SERVER="http://staging.faza.io/api/back-office/"
ENV REACT_APP_API_USER="http://staging.faza.io/api/back-office/user"
ENV REACT_APP_API_PIM="http://staging.faza.io/api/back-office/pim"
RUN npm run build

# FROM registry.faza.io/node:12-stretch-slim
FROM node:12-stretch-slim
WORKDIR /code
RUN npm install -g serve
COPY --from=builder /code/build /code/
#COPY --from=builder /code/package.json /code/package.json
#COPY --from=builder /code/package-lock.json /code/package-lock.json
#COPY --from=builder /code/tsconfig.json /code/tsconfig.json
#COPY --from=builder /code/yarn.lock /code/yarn.lock
#ADD ./src/ /code/src
#ADD ./package.json /code
#RUN npm install
#CMD npm run build &&  npx local-web-server -d ./build --spa index.html  -p 3000 -z
EXPOSE 3000
#EXPOSE 35729
#CMD ["bash"]
#RUN rm -rf /codes/nodu_modules
#CMD npm run start
WORKDIR /code
#CMD npx local-web-server -d . --spa index.html  -p 3000 -z
CMD serve -s -l 3000
