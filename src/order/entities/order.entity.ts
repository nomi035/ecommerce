import { BaseEntity } from '../../../base.entity';
import { Column, Entity, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { OrderItem } from './order-item.entity';
import { ShippingAddress } from '../../shipping-address/entities/shipping-address.entity';

export enum OrderStatus {
    PENDING = 'PENDING',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

@Entity('Order')
export class Order extends BaseEntity {
    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status: OrderStatus;

    @Column('decimal', { precision: 10, scale: 2 })
    totalAmount: number;

    @ManyToOne(() => User, (user) => user.orders, { eager: true })
    user: User;

    @OneToMany(() => OrderItem, (orderItem) => orderItem.order, { cascade: true })
    items: OrderItem[];

    @OneToOne(() => ShippingAddress, (shippingAddress) => shippingAddress.order, { cascade: true })
    shippingAddress: ShippingAddress;
}
