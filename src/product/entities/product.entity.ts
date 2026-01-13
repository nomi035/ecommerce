import { BaseEntity } from 'base.entity';
import { Column, Entity } from 'typeorm';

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
}
