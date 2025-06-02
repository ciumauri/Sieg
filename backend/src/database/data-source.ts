import { DataSource } from 'typeorm';
import { typeOrmConfig } from './typeorm-common-config';

export default new DataSource({
  ...typeOrmConfig,
});
