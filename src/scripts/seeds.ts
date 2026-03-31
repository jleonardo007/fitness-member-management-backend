import 'reflect-metadata';
import { runSeeds } from '../database/seeds';

runSeeds().catch((error) => {
  console.error('Error running seeds:', error);
  process.exit(1);
});
