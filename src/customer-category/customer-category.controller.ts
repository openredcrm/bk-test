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
import { CustomerCategoryService } from './customer-category.service';
import { CreateCustomerCategoryDto } from './dto/create-customer-category.dto';
import { UpdateCustomerCategoryDto } from './dto/update-customer-category.dto';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Customer Categories')
@ApiBearerAuth()
@Controller('customer-categories')
export class CustomerCategoryController {
  private readonly logger = new Logger(CustomerCategoryController.name);

  constructor(private readonly categoryService: CustomerCategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new customer category' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'Customer category successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Category initials already exist',
  })
  async create(@Body() createCategoryDto: CreateCustomerCategoryDto) {
    try {
      this.logger.log('Creating a new customer category...');
      const category = await this.categoryService.create(createCategoryDto);

      return ApiResponse.created('Customer category created successfully', {
        id: category.id,
        description: category.description,
      });
    } catch (error) {
      this.logger.error(`Error creating category: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get paginated customer categories list' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of customer categories',
  })
  async findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    try {
      this.logger.log(`Fetching categories - Page: ${page}, Limit: ${limit}`);
      const { data, total } = await this.categoryService.findAll({
        page,
        limit,
      });

      return ApiResponse.success('Customer categories retrieved successfully', {
        categories: data.map((category) => ({
          id: category.id,
          description: category.description,
        })),
        total,
        page,
        limit,
      });
    } catch (error) {
      this.logger.error(`Error fetching categories: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer category by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Category found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Category not found',
  })
  async findOne(@Param('id') id: number) {
    try {
      this.logger.log(`Fetching category with ID: ${id}`);
      return await this.categoryService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching category: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a customer category' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'Category successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Category not found',
  })
  async update(
    @Param('id') id: number,
    @Body() updateCategoryDto: UpdateCustomerCategoryDto,
  ) {
    try {
      this.logger.log(`Updating category with ID: ${id}`);
      return await this.categoryService.update(id, updateCategoryDto);
    } catch (error) {
      this.logger.error(`Error updating category: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a customer category' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Category successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Category not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: number) {
    try {
      this.logger.log(`Deleting category with ID: ${id}`);
      await this.categoryService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting category: ${error.message}`);
      throw error;
    }
  }
}
