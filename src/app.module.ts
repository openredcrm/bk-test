import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { typeOrmConfig } from './config/typeorm.config';
import { PassportModule } from '@nestjs/passport';
import { LoggingModule } from './common/logging/logging.module';
import { CustomerModule } from './customer/customer.module';
import { CustomerCategoryModule } from './customer-category/customer-category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule, LoggingModule],
      useFactory: (configService: ConfigService) =>
        typeOrmConfig(configService),
      inject: [ConfigService],
    }),
    CustomerModule,
    CustomerCategoryModule,
  ],
})
export class AppModule {}
