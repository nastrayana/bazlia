#!/usr/bin/env bash

#docker build -f Dockerfile-deps -t backoffice-deps .
#docker run backoffice-deps


make compose TAG=backoffice-react
docker tag backoffice-react registry.faza.io/backoffice-react/backoffice-react:staging
docker push registry.faza.io/backoffice-react/backoffice-react:staging
make compose-dev TAG=backoffice-react-dev
