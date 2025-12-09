import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PropertyModule } from './property/property.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import dbConfig from './config/db.config';
import dbConfigProduction from './config/db.config.production';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    expandVariables: true,
    load: [dbConfig, dbConfigProduction]
  }),
  PropertyModule, TypeOrmModule.forRootAsync({
    useFactory: (config: ConfigService) => {
      const isProd = config.get('NODE_ENV') === 'production';
      return isProd ? dbConfigProduction() : dbConfig();
    },
    inject: [ConfigService],
  }), UserModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
