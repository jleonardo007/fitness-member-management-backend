import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env.test') });

import { AppDataSource } from '../src/database/data-source';
import { runSeeds } from '../src/database/seeds';

export default async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    await runSeeds();
  }
};
