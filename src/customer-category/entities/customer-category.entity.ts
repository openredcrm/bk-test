import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Customer } from '../../customer/entities/customer.entity';

@Entity('customer_category')
export class CustomerCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  description: string;

  @Column({ type: 'char', length: 3 })
  initials: string;

  @Column({ type: 'char', length: 36, unique: true })
  uuid: string;

  @OneToMany(() => Customer, (customer) => customer.customerCategory)
  customers: Customer[];
}
