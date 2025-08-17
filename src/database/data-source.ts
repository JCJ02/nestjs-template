import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

// Load Environment Variables in the .env file.
dotenv.config();

const AppDataSource = new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    entities: [__dirname + '/../**/*.entity.{ts,js}'],
    migrations: [__dirname + '/migrations/*.{ts,js}'],
    synchronize: false,
});

export default AppDataSource;

// TO GENERATE MIGRATION: npm run typeorm migration:generate ./src/database/migrations/CreateUsersAccountsRoles --dataSource ./src/database/data-source.ts
// TO RUN THE MIGRATION: npx typeorm migration:run --dataSource src/database/data-source.ts