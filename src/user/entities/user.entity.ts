import { BaseEntity } from '../../../base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { Order } from '../../order/entities/order.entity';

@Entity('User')
export class User extends BaseEntity {
  @Column()
  name: string;
  @Column()
  password: string;
  @Column()
  email: string;
  @Column()
  phone: string;
  @Column({ nullable: true })
  address: string;
  @Column({ nullable: true })
  role: Role;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
}

export enum Role {

  ADMIN = 'admin',
}
