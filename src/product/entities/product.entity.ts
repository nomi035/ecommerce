import { BaseEntity } from '../../../base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { ProductVariation } from './product-variation.entity';

@Entity('Product')
export class Product extends BaseEntity {
    @Column()
    name: string;

    @Column()
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column('int')
    stock: number;

    @Column({ nullable: true })
    imageUrl: string;

    @OneToMany(() => ProductVariation, (variation) => variation.product, { cascade: true })
    variations: ProductVariation[];
}
