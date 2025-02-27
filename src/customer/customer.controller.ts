import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  HttpStatus,
  Query,
  Logger,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Customers')
@ApiBearerAuth()
@Controller('customers')
export class CustomerController {
  private readonly logger = new Logger(CustomerController.name);

  constructor(private readonly customerService: CustomerService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new customer' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'Customer successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Tax ID already exists',
  })
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    try {
      console.log('Creating a new customer...');
      this.logger.log('Creating a new customer...');
      const customer = await this.customerService.create(createCustomerDto);

      return ApiResponse.created('Customer created successfully', {
        id: customer.id,
        name: customer.name,
      });
    } catch (error) {
      this.logger.error(`Error creating customer: ${error.message}`);
      throw error;
    }
  }

  @Get('search/phone/:phone')
  @ApiOperation({ summary: 'Search customer by phone number' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Customer found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Customer not found',
  })
  async searchByPhone(@Param('phone') phone: string) {
    try {
      this.logger.log(`Searching customer with phone: ${phone}`);
      const customer = await this.customerService.findByPhone(phone);
      return ApiResponse.success('Customer found', { customer });
    } catch (error) {
      this.logger.error(`Error searching customer: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get paginated customers list' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of customers',
  })
  async findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    try {
      this.logger.log(`Fetching customers - Page: ${page}, Limit: ${limit}`);
      const { data, total } = await this.customerService.findAll({
        page,
        limit,
      });

      return ApiResponse.success('Customers retrieved successfully', {
        customers: data.map((customer) => ({
          customer,
        })),
        total,
        page,
        limit,
      });
    } catch (error) {
      this.logger.error(`Error fetching customers: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Customer found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Customer not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      this.logger.log(`Fetching customer with ID: ${id}`);
      return await this.customerService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching customer: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a customer' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'Customer successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Customer not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    try {
      this.logger.log(`Updating customer with ID: ${id}`);
      return await this.customerService.update(id, updateCustomerDto);
    } catch (error) {
      this.logger.error(`Error updating customer: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a customer' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Customer successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Customer not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    try {
      this.logger.log(`Deleting customer with ID: ${id}`);
      await this.customerService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting customer: ${error.message}`);
      throw error;
    }
  }
}
