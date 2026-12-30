import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';

// Prisma does not load the ".env" file by itself
if (existsSync('.env')) {
    process.loadEnvFile('.env');
}

export default defineConfig({
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations'
    },
    datasource: {
        // Not required to generate the client, for example in a Docker build
        url: process.env.DATABASE_URL ?? ''
    }
});
