import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions.js";
import * as path from "path";
import { registerAs } from "@nestjs/config";

export default registerAs('dbconfig.dev', (): PostgresConnectionOptions => ({
  url: process.env.URL!,
  type: "postgres",
  port: Number(process.env.DB_PORT ?? 5432),

  ssl: true,
  extra: {
    ssl: { rejectUnauthorized: false }
  },

  entities: [path.resolve(__dirname, '..') + "/**/*.entity{.ts,.js}"],
  synchronize: true
})
);
