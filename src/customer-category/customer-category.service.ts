import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomerCategory } from './entities/customer-category.entity';
import { CreateCustomerCategoryDto } from './dto/create-customer-category.dto';
import { UpdateCustomerCategoryDto } from './dto/update-customer-category.dto';
import { v4 as uuidv4 } from 'uuid';
import { AppLogger } from '../common/logging/logger.service';

@Injectable()
export class CustomerCategoryService {
  constructor(
    private readonly logger: AppLogger,
    @InjectRepository(CustomerCategory)
    private readonly categoryRepository: Repository<CustomerCategory>,
  ) {}

  async create(
    createCategoryDto: CreateCustomerCategoryDto,
  ): Promise<CustomerCategory> {
    try {
      const { description, initials } = createCategoryDto;

      this.logger.log(
        `Checking if category initials exist: ${initials}`,
        'CustomerCategoryService',
      );
      const existingCategory = await this.categoryRepository.findOne({
        where: { initials },
      });

      if (existingCategory) {
        throw new ConflictException(
          `Category with initials "${initials}" already exists`,
        );
      }

      const category = this.categoryRepository.create({
        ...createCategoryDto,
        uuid: uuidv4(),
      });

      const savedCategory = await this.categoryRepository.save(category);
      this.logger.log(
        `Category created successfully: ${savedCategory.id}`,
        'CustomerCategoryService',
      );

      return savedCategory;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'CustomerCategoryService',
      );
      throw error;
    }
  }

  async findAll({ page = 1, limit = 10 }): Promise<{
    data: CustomerCategory[];
    total: number;
    page: number;
    limit: number;
  }> {
    try {
      this.logger.log(
        `Fetching categories - Page: ${page}, Limit: ${limit}`,
        'CustomerCategoryService',
      );

      const [data, total] = await this.categoryRepository.findAndCount({
        take: limit,
        skip: (page - 1) * limit,
      });

      return { data, total, page, limit };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'CustomerCategoryService',
      );
      throw error;
    }
  }

  async findOne(id: number): Promise<CustomerCategory> {
    try {
      this.logger.log(
        `Searching for category with ID: ${id}`,
        'CustomerCategoryService',
      );

      const category = await this.categoryRepository.findOne({
        where: { id },
      });

      if (!category) {
        throw new NotFoundException(
          `Customer Category with ID ${id} not found`,
        );
      }

      return category;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'CustomerCategoryService',
      );
      throw error;
    }
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCustomerCategoryDto,
  ): Promise<CustomerCategory> {
    try {
      this.logger.log(
        `Updating category with ID: ${id}`,
        'CustomerCategoryService',
      );

      const category = await this.findOne(id);
      Object.assign(category, updateCategoryDto);

      const updatedCategory = await this.categoryRepository.save(category);
      return updatedCategory;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'CustomerCategoryService',
      );
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      this.logger.log(
        `Deleting category with ID: ${id}`,
        'CustomerCategoryService',
      );

      const category = await this.findOne(id);
      await this.categoryRepository.remove(category);
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'CustomerCategoryService',
      );
      throw error;
    }
  }
}
