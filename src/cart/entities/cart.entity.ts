import { BaseEntity } from 'base.entity';
import { Entity, ManyToOne, OneToMany, Column } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { CartItem } from './cart-item.entity';

@Entity('Cart')
export class Cart extends BaseEntity {
    @ManyToOne(() => User, { eager: true, nullable: true })
    user?: User;

    @Column({ nullable: true })
    guestId?: string;

    @OneToMany(() => CartItem, (cartItem) => cartItem.cart, { cascade: true, eager: true })
    items: CartItem[];
}
