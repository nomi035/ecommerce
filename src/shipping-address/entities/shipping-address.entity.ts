import { BaseEntity } from '../../../base.entity';
import { Column, Entity, OneToOne, JoinColumn } from 'typeorm';
import { Order } from '../../order/entities/order.entity';

@Entity('ShippingAddress')
export class ShippingAddress extends BaseEntity {
    @Column()
    addressLine1: string;

    @Column({ nullable: true })
    addressLine2: string;

    @Column()
    city: string;

    @Column()
    state: string;

    @Column()
    postalCode: string;

    @Column()
    country: string;

    @OneToOne(() => Order, (order) => order.shippingAddress)
    @JoinColumn()
    order: Order;
}
