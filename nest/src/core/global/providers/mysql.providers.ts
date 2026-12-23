import * as path from 'path';
import { DataSource } from 'typeorm';

export const mysqlProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'mysql',
        host: process.env.DATABASEHOST,
        port: +process.env.DATABASEPORT,
        username: process.env.DATABASEUSERNAME,
        password: process.env.DATABASEPASSWORD,
        database: process.env.DATABASENAME,
        entities: [
          // Entidades compartidas (core).
          path.join(__dirname, '../../**/*.entity{.ts,.js}'),
          // Entidades propias de clientes (overlay).
          path.join(__dirname, '../../../../../clients/**/*.entity{.ts,.js}'),
        ],
        // En multi-tenant está prohibido alterar esquemas automáticamente.
        synchronize: false,
        logging: false,
      });

      return dataSource.initialize();
    },
  },
];
