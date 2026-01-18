import { BaseEntity } from '../../../base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { Product } from '../../product/entities/product.entity';
import { ProductVariation } from '../../product/entities/product-variation.entity';

@Entity('OrderItem')
export class OrderItem extends BaseEntity {
    @Column('int')
    quantity: number;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
    order: Order;

    @ManyToOne(() => Product, { eager: true })
    product: Product;

    @ManyToOne(() => ProductVariation, { eager: true, nullable: true })
    variation: ProductVariation;
}
