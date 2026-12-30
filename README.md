
# NestJS 12 API project template

[![License](https://img.shields.io/github/license/saluki/nestjs-template.svg)](https://github.com/saluki/nestjs-template/blob/master/LICENSE)

Scaffold quickly your next [NestJS 12](https://nestjs.com/) API project with 
❤️ using this template

- Crafted for Docker environments (Dockerfile support and environment variables)
- REST API with [Prisma](https://www.prisma.io/) support 
- Swagger documentation, [Joi](https://github.com/hapijs/joi) validation, Winston logger, ...
- Folder structure, code samples and best practices
- Fast HTTP server with [Fastify](https://fastify.dev/)

## 1. Getting started

### 1.1 Requirements

Before starting, make sure you have at least those components on your workstation:

- An up-to-date release of [NodeJS](https://nodejs.org/) such as 26.x and NPM (11.21.3 or later)
- A database such as PostgreSQL. You may use the provided `docker-compose.yml` file.

[Docker](https://www.docker.com/) may also be useful for advanced testing and image building, although it is not required for development.

### 1.2 Project configuration

Start by cloning this project on your workstation or click on ["Use this template"](https://github.com/new?template_name=nestjs-template&template_owner=Saluki) in Github.

``` sh
git clone https://github.com/saluki/nestjs-template my-project
```

The next thing will be to install all the dependencies of the project.

```sh
cd ./my-project
npm ci
```

Once the dependencies are installed, you can now configure your project by creating a new `.env` file containing the environment variables used for development.

```
cp .env.example .env
vi .env
```

For a standard development configuration, you can leave the default values for `API_PORT`, `API_PREFIX` and `API_CORS` under the `Api configuration` section. The `SWAGGER_ENABLE` rule allows you to control the Swagger documentation module for NestJS. Leave it to `1` when starting this example.

The API only listens on `127.0.0.1` by default. Set `API_HOST` to `0.0.0.0` to make it reachable from other machines, as already done in the `Dockerfile`.

Next comes to the Prisma configuration: change the DATABASE_URL according to your own database setup.

Last but not least, define a `JWT_SECRET` to sign the JWT tokens or leave the default value in a development environment. Update the `JWT_ISSUER` to the correct value as set in the JWT. 

### 1.3 Launch and discover

You are now ready to launch the NestJS application using the command below.

```sh
# Generate the Prisma client in "src/generated"
npm run generate

# For use in development environments only, performs a Prisma migration
npx prisma migrate dev

# Launch the development server and reload it on changes
npm run dev
```

You can now head to `http://localhost:3000/docs` and see your API Swagger docs. The example passenger API is located at the `http://localhost:3000/api/v1/passengers` endpoint.

For restricted routes, for testing you can use the below JWT (valid with the default values of `.env.example`)

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoicmVzdHJpY3RlZCIsImlhdCI6MTYzMTEwNDMzNCwiaXNzIjoiSXNzdWVyQXBwbGljYXRpb24ifQ.ylXdHhwMaUJz09kdANiLsrsSRLFKGCPjb6BchSGSvEo
```

> The sample JWT above does not have an expiry, remember to use a valid JWT and enforce the required claims in production

## 2. Project structure

This template was made with a well-defined directory structure.

```sh
src/
├── modules
│   ├── app.module.ts
│   ├── common/  # The common module contains pipes, guards, service and provider used in the whole application
│   ├── passenger/  # A module example that manages "passenger" resources
│   │   ├── controller/
│   │   │   └── passenger.controller.ts
│   │   ├── flow/  # The "flow" directory contains the pipes, interceptors and everything that may change the request or response flow
│   │   │   └── passenger.pipe.ts
│   │   ├── model/
│   │   │   ├── passenger.data.ts  # The model that will be returned in the response
│   │   │   └── passenger.input.ts  # The model that is used in the request
│   │   ├── passenger.module.ts
│   │   ├── service/
│   │   │   └── passenger.service.ts
│   │   └── spec/
│   └── tokens.ts
└── server.ts
```

## 3. Default NPM commands

The NPM commands below are already included with this template and can be used to quickly run, build and test your project.

```sh
# Start the application using the transpiled NodeJS
npm run start

# Generate the Prisma client, required after each change of the Prisma schema
npm run generate

# Run the application in watch mode
npm run dev

# Generate the Prisma client and transpile the TypeScript files
npm run build

# Run the project' functional tests (requires a migrated database)
npm run test

# Lint the project files using ESLint
npm run lint
```

## 4. Dependency security

This template is configured to reduce the risk of installing a malicious NPM package. The rules are located in the `.npmrc` and `package.json` files:

- **7-day cooldown**: versions published less than 7 days ago are ignored, as most malicious releases are detected and removed within days
- **Exact versions**: dependencies are pinned in `package.json`, and `package-lock.json` pins all the transitive ones. Commit both files and use `npm ci` to install the project
- **No install scripts**: the installation fails if a package has an install script that was not reviewed in the `allowScripts` section of `package.json`
- **Registry only**: dependencies from git repositories and remote URLs are refused

If a security fix must be installed before the end of the cooldown, review the release and exclude this package only:

```sh
npm install <package>@<version> --min-release-age-exclude=<package>
```

The `overrides` section of `package.json` forces patched versions of vulnerable transitive dependencies. Remove an entry once the parent package depends on a patched version.

## 5. Healtcheck support

A healthcheck API is a REST endpoint that can be used to validate the status of the service along with its dependencies. The healthcheck API endpoint internally triggers an overall health check of the service. This can include database connection checks, system properties, disk availability and memory availability.

The example healthcheck endpoint can be request with the token located in the `HEALTH_TOKEN` environment variable.

```sh
curl -H 'Authorization: Bearer ThisMustBeChanged' http://localhost:3000/api/v1/health
```

## 6. Project goals

The goal of this project is to provide a clean and up-to-date "starter pack" for REST API projects that are built with NestJS.

## 7. Contributing

Feel free to suggest an improvement, report a bug, or ask something: [https://github.com/saluki/nestjs-template/issues](https://github.com/saluki/nestjs-template/issues)
