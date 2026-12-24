# Developer Notes for the Project

## Prerequisites

- Node.js (version 14 or higher)
- pnpm (version 6 or higher)
- docker (for containerization)
- Bruno (for API testing)

## Commands

### Common Commands to be used for the Project

#### `PNPM` Commands

- `pnpm install`: Installs all dependencies listed in the `package.json` file.
- `pnpm run <command>`: Runs a script defined in the `package.json` file.
- `pnpm --filter <package-name> <command>`: Runs a defined command for a specific package in a monorepo setup.
- `pnpm exec turbo run dev --filter="api..."`: Runs the development server for the API package in a monorepo setup using TurboRepo and also the dependency packages that are required for the API package to run.

#### `Docker` Commands

- `docker build -t <image-name> .`: Builds a Docker image from the Dockerfile in the current directory.
- `docker run -p <host-port>:<container-port> <image-name>`: Runs a Docker container from the specified image and maps the host port to the container port.
- `docker compose up -d`: Starts all services defined in the `docker-compose.yml` file in detached mode.
- `docker compose stop`: Stops all running services defined in the `docker-compose.yml` file. Use this for a quick restart of the services without rebuilding the images.
- `docker compose down`: Stops and removes all services defined in the `docker-compose.yml` file. Use this when you want to completely shut down the services and remove any associated resources.

#### `NestJS` Commands

- `nest new <project-name>`: Creates a new NestJS project with the specified name.
- `nest generate <schematic> <name>`: Generates a new component, module, service, or other schematic in the NestJS project.
- `nest build`: Compiles the NestJS project into JavaScript files in the `dist` directory.
- `nest start`: Starts the NestJS application in development mode.
- `nest start --watch`: Starts the NestJS application in development mode with file watching enabled, allowing for automatic restarts on code changes.
- `nest test`: Runs the unit tests for the NestJS application.
- `nest test --watch`: Runs the unit tests for the NestJS application in watch mode, allowing for automatic re-running of tests on code changes.
- `nest lint`: Runs the linter for the NestJS application to check for code style and formatting issues.
- `nest info`: Displays information about the NestJS project, including versions of dependencies and environment details.

#### `TurboRepo` Commands

- `turbo run <command>`: Runs a command across all packages in the monorepo.
- `turbo run <command> --filter=<package-name>`: Runs a command for a specific package in the monorepo.
- `turbo run <command> --filter=<package-name>...`: Runs a command for a specific package and its dependencies in the monorepo

#### `Prisma` Commands

- `prisma generate`: Generates the Prisma client based on the schema defined in `schema.prisma`.
- `prisma migrate dev`: Applies migrations to the database based on the schema defined in `schema.prisma`.
- `prisma migrate deploy`: Applies migrations to the database in a production environment.
- `prisma studio`: Opens the Prisma Studio web interface for interacting with the database.
- `prisma db push`: Pushes the Prisma schema changes to the database without generating a migration file.
- `prisma db pull`: Pulls the current database schema and updates the Prisma schema file accordingly.

### How to Run the Project

#### Setting up the Project

- Clone the repository to your local machine.

```bash
git clone https://github.com/pranulkbv28/GeoQuest-AI.git
```

- Navigate to the project directory.

- Run installation command to install all dependencies in all packages.

```bash
pnpm install --frozen-lockfile
```

(Optional)

- If you want to install a dep for a certain package, you can use the following command:

```bash
pnpm --filter <package-name> add <dependency-name>
```

- To reinstall all dependencies in all packages, you can use the following command (we have made our own command for this):

```bash
pnpm reinstall
```

#### Working with the Project

- We use `Docker` for containerization of the project. To start the project, you can use the following command:

```bash
# To start the project in detached mode, you can use the following command:
docker compose up -d

# To stop the project, you can use the following command:
docker compose down

# To check what is running in the docker, you can use the following command:
docker ps
```

- To run a specific package in the project that will run the development server for the specified package and also its dependencies, you can use the following command:

```bash
pnpm exec turbo run dev --filter="<package-name>..."
```

- To install a new dependency for a specific package, you can use the following command:

```bash
pnpm --filter <package-name> add <dependency-name>
```

- To remove a dependency from a specific package, you can use the following command:

```bash
pnpm --filter <package-name> remove <dependency-name>
```

- To create nest module, nestservice, nestcontroller, nestgateway, nestpipe, nestguard, nestinterceptor, nestdecorator, nestfilter, nestresolver, you can use the following command:

```bash
pnpm exec nest generate <schematic> <name>
```

Or if you want an entire resource (module, service, controller) you can use the following command:

```bash
pnpm exec nest generate resource <name>
```

#### Database Package of the Project

- If any changes are made in the `@geoquest-ai/database` package, you will have to do the following steps to apply the changes to use them in the other packages:

```bash
# 1. Create and apply the database migration
pnpm --filter @geoquest-ai/database exec prisma migrate dev
# give a name to the migration when prompted

# 2. Regenerate the Prisma Client
pnpm --filter @geoquest-ai/database exec prisma generate

# 3. Rebuild the database package
pnpm --filter @geoquest-ai/database build
```

- To get the same migrations in any new db (local, staging, production), you can use the following command:

```bash
pnpm --filter @geoquest-ai/database exec prisma migrate deploy
```

- We also have a few `seed` and `sync` scripts in the `@geoquest-ai/database` package that you can use to seed and sync the database. You can use the following commands:

```bash
# To sync the countries
pnpm --filter @geoquest-ai/database sync:countries

# To seed the categories
pnpm --filter @geoquest-ai/database seed:categories

# To seed the questions
pnpm --filter @geoquest-ai/database seed:questions
```

- To access the data in the db via

  - Terminal, you can use the following command:

    ```bash
    docker exec -it geoquest-postgres psql -U geoquest -d geoquest
    ```

  - Prisma Studio, you can use the following credentials:

    ```bash
    pnpm --filter @geoquest-ai/database exec prisma studio
    ```

  - GUI, you can use the following credentials:

    ```txt
    Host: localhost
    Port: 5432
    Database: geoquest
    User: geoquest
    Password: geoquest
    ```
