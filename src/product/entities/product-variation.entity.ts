import { BaseEntity } from '../../../base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Product } from './product.entity';

@Entity('ProductVariation')
export class ProductVariation extends BaseEntity {
    @Column()
    name: string; // e.g., "Size", "Color"

    @Column()
    value: string; // e.g., "Large", "Red"

    @Column('decimal', { precision: 10, scale: 2, nullable: true })
    priceAdjustment: number; // Additional price for this variation (can be 0)

    @Column('int', { default: 0 })
    stock: number; // Stock specific to this variation

    @Column({ nullable: true })
    sku: string; // SKU for this specific variation

    @ManyToOne(() => Product, (product) => product.variations, { onDelete: 'CASCADE' })
    product: Product;
}
