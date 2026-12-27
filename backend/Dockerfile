FROM node:22-alpine
LABEL authors="Jake Lariviere"

# AWS Lambda Web Adapter
COPY --from=public.ecr.aws/awsguru/aws-lambda-adapter:1.1.0 /lambda-adapter /opt/extensions/lambda-adapter

WORKDIR /app

# RDS certificates
RUN apk add --no-cache ca-certificates curl

RUN curl -fsSL \
    https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem \
    -o /etc/ssl/certs/rds-global-bundle.pem

COPY package*.json ./
RUN npm ci

COPY . .

RUN POSTGRES_PRISMA_URL=postgresql://placeholder:placeholder@localhost:5432/placeholder npx prisma generate

RUN npm run build

ENV NPM_CONFIG_CACHE=/tmp/.npm
ENV AWS_LWA_PORT=8080
ENV AWS_LWA_READINESS_CHECK_PATH=/health
ENV AWS_LWA_READINESS_CHECK_HEALTHY_STATUS=200-299

EXPOSE 8080

CMD ["npm", "run", "start:lambda"]