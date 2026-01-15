import { BaseEntity } from 'base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Cart } from './cart.entity';
import { Product } from '../../product/entities/product.entity';
import { ProductVariation } from '../../product/entities/product-variation.entity';

@Entity('CartItem')
export class CartItem extends BaseEntity {
    @Column('int')
    quantity: number;

    @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
    cart: Cart;

    @ManyToOne(() => Product, { eager: true })
    product: Product;

    @ManyToOne(() => ProductVariation, { eager: true, nullable: true })
    variation: ProductVariation;
}
