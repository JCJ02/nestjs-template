import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

// Load Environment Variables in the .env file.
dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  synchronize: false,
});

export default AppDataSource;

// To create migration: npm run typeorm migration:generate src/databse/migrations/InitSchema
// To run the migration: npm run typeorm migration:run
