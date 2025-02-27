import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';
import { CustomerCategory } from '../customer-category/entities/customer-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CustomerCategory, Customer])],
  controllers: [CustomerController],
  providers: [CustomerService],
})
export class CustomerModule {}
