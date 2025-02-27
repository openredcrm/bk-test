import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CustomerCategory } from '../../customer-category/entities/customer-category.entity';
import { PriorityEnum } from '../dto/create-customer.dto';

@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn()
  id: string;

  @Column({ name: 'customer_category_id' })
  customerCategoryId: number;

  @Column({ length: 250 })
  name: string;

  @Column({ name: 'tax_id', length: 255, unique: true })
  taxId: string;

  @Column({ length: 60, nullable: true })
  activity: string;

  @Column({ length: 150, nullable: true })
  contact: string;

  @Column({ length: 30, nullable: true })
  cellphone: string;

  @Column({ length: 60, nullable: true })
  email: string;

  @Column({ length: 60, nullable: true })
  address: string;

  @Column({ type: 'double', nullable: true })
  latitude: number;

  @Column({ type: 'double', nullable: true })
  longitude: number;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate: Date;

  @Column({
    name: 'credit_limit',
    type: 'decimal',
    precision: 19,
    scale: 4,
    default: 0.0,
  })
  creditLimit: number;

  @Column({ type: 'tinyint', width: 1, default: 1 })
  status: boolean;

  @Column({ length: 36 })
  uuid: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => CustomerCategory)
  @JoinColumn({ name: 'customer_category_id' })
  customerCategory: CustomerCategory;

  @Column({ type: 'enum', enum: PriorityEnum, default: PriorityEnum.MEDIA })
  priority: PriorityEnum;
}
