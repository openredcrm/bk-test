import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CustomerCategory } from '../customer-category/entities/customer-category.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { v4 as uuidv4 } from 'uuid';
import { AppLogger } from '../common/logging/logger.service';

@Injectable()
export class CustomerService {
  constructor(
    private readonly logger: AppLogger,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(CustomerCategory)
    private readonly customerCategoryRepository: Repository<CustomerCategory>,
  ) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    try {
      console.log('Creating a new customer...');

      const { customerCategoryId } = createCustomerDto;

      this.logger.log(
        `Validating customer category ID: ${customerCategoryId}`,
        'CustomerService',
      );
      const category = await this.customerCategoryRepository.findOne({
        where: { id: customerCategoryId },
      });

      if (!category) {
        throw new NotFoundException(
          `Customer Category with ID ${customerCategoryId} not found`,
        );
      }

      const customer = this.customerRepository.create({
        ...createCustomerDto,
        uuid: uuidv4(),
      });

      const savedCustomer = await this.customerRepository.save(customer);
      this.logger.log(
        `Customer created successfully: ${savedCustomer.id}`,
        'CustomerService',
      );

      return savedCustomer;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }

  async findByPhone(phone: string): Promise<Customer> {
    try {
      this.logger.log(
        `Searching for customer with phone: ${phone}`,
        'CustomerService',
      );

      const customer = await this.customerRepository.findOne({
        where: { cellphone: phone },
        relations: ['customerCategory'],
      });

      if (!customer) {
        throw new NotFoundException(`Customer with phone ${phone} not found`);
      }

      return customer;
    } catch (error) {
      this.logger.error(
        `Error in findByPhone(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }

  async findAll({ page = 1, limit = 10 }): Promise<{
    data: Customer[];
    total: number;
    page: number;
    limit: number;
  }> {
    try {
      this.logger.log(
        `Fetching customers - Page: ${page}, Limit: ${limit}`,
        'CustomerService',
      );

      const [data, total] = await this.customerRepository.findAndCount({
        relations: ['customerCategory'],
        take: limit,
        skip: (page - 1) * limit,
      });

      return { data, total, page, limit };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }

  async findOne(id: string): Promise<Customer> {
    try {
      this.logger.log(
        `Searching for customer with ID: ${id}`,
        'CustomerService',
      );

      const customer = await this.customerRepository.findOne({
        where: { id },
        relations: ['customerCategory'],
      });

      if (!customer) {
        throw new NotFoundException(`Customer with ID ${id} not found`);
      }

      return customer;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }

  async update(
    id: string,
    updateCustomerDto: UpdateCustomerDto,
  ): Promise<Customer> {
    try {
      this.logger.log(`Updating customer with ID: ${id}`, 'CustomerService');

      const customer = await this.findOne(id);
      Object.assign(customer, updateCustomerDto);

      const updatedCustomer = await this.customerRepository.save(customer);
      return updatedCustomer;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      this.logger.log(`Deleting customer with ID: ${id}`, 'CustomerService');

      const customer = await this.findOne(id);
      await this.customerRepository.remove(customer);
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'CustomerService',
      );
      throw error;
    }
  }
}
