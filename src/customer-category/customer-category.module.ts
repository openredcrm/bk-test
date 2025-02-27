import { Module } from '@nestjs/common';
import { CustomerCategoryService } from './customer-category.service';
import { CustomerCategoryController } from './customer-category.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerCategory } from '../customer-category/entities/customer-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CustomerCategory])],
  controllers: [CustomerCategoryController],
  providers: [CustomerCategoryService],
})
export class CustomerCategoryModule {}
