import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart-item.entity';
import { Product } from '../product/entities/product.entity';
import { ProductVariation } from '../product/entities/product-variation.entity';
import { User } from '../user/entities/user.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
    constructor(
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,
        @InjectRepository(CartItem)
        private readonly cartItemRepository: Repository<CartItem>,
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        @InjectRepository(ProductVariation)
        private readonly variationRepository: Repository<ProductVariation>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async getOrCreateCart(userId: string | number): Promise<Cart> {
        let cart: Cart | null = null;
        const isNumeric = !isNaN(Number(userId)) && typeof userId !== 'object';

        if (isNumeric) {
            const numericUserId = Number(userId);
            const user = await this.userRepository.findOne({ where: { id: numericUserId } });
            if (user) {
                cart = await this.cartRepository.findOne({
                    where: { user: { id: numericUserId } },
                    relations: ['items', 'items.product', 'items.variation', 'user'],
                });

                if (!cart) {
                    cart = this.cartRepository.create({ user, items: [] });
                    cart = await this.cartRepository.save(cart);
                }
                return cart;
            }
        }

        // If not a valid user ID or user not found, treat as guestId
        const guestId = userId.toString();
        cart = await this.cartRepository.findOne({
            where: { guestId },
            relations: ['items', 'items.product', 'items.variation', 'user'],
        });

        if (!cart) {
            cart = this.cartRepository.create({ guestId, items: [] });
            cart = await this.cartRepository.save(cart);
        }

        return cart;
    }

    async getCart(userId: string | number): Promise<Cart> {
        return await this.getOrCreateCart(userId);
    }

    async addToCart(userId: string | number, addToCartDto: AddToCartDto): Promise<Cart> {
        const cart = await this.getOrCreateCart(userId);

        const product = await this.productRepository.findOne({ where: { id: addToCartDto.productId } });
        if (!product) {
            throw new NotFoundException(`Product with ID ${addToCartDto.productId} not found`);
        }

        let variation: ProductVariation | null = null;
        if (addToCartDto.variationId) {
            variation = await this.variationRepository.findOne({
                where: { id: addToCartDto.variationId, product: { id: product.id } },
            });
            if (!variation) {
                throw new NotFoundException(`Variation with ID ${addToCartDto.variationId} not found for product ${product.name}`);
            }
        }

        // Check if item already exists in cart
        const existingItem = cart.items?.find(
            (item) =>
                item.product.id === product.id &&
                ((!variation && !item.variation) || (variation && item.variation?.id === variation.id)),
        );

        if (existingItem) {
            // Update quantity
            existingItem.quantity += addToCartDto.quantity;
            await this.cartItemRepository.save(existingItem);
        } else {
            // Add new item
            const cartItem = this.cartItemRepository.create({
                cart,
                product,
                variation,
                quantity: addToCartDto.quantity,
            });
            await this.cartItemRepository.save(cartItem);
        }

        return await this.getOrCreateCart(userId);
    }

    async updateCartItem(userId: string | number, cartItemId: number, updateDto: UpdateCartItemDto): Promise<Cart> {
        const cart = await this.getOrCreateCart(userId);

        const cartItem = cart.items?.find((item) => item.id === cartItemId);
        if (!cartItem) {
            throw new NotFoundException(`Cart item with ID ${cartItemId} not found in your cart`);
        }

        cartItem.quantity = updateDto.quantity;
        await this.cartItemRepository.save(cartItem);

        return await this.getOrCreateCart(userId);
    }

    async removeFromCart(userId: string | number, cartItemId: number): Promise<Cart> {
        const cart = await this.getOrCreateCart(userId);

        const cartItem = cart.items?.find((item) => item.id === cartItemId);
        if (!cartItem) {
            throw new NotFoundException(`Cart item with ID ${cartItemId} not found in your cart`);
        }

        await this.cartItemRepository.remove(cartItem);

        return await this.getOrCreateCart(userId);
    }

    async clearCart(userId: string | number): Promise<void> {
        const cart = await this.getOrCreateCart(userId);

        if (cart.items && cart.items.length > 0) {
            await this.cartItemRepository.remove(cart.items);
        }
    }

    async getCartSummary(userId: string | number): Promise<{ cart: Cart; totalItems: number; totalPrice: number }> {
        const cart = await this.getOrCreateCart(userId);

        let totalItems = 0;
        let totalPrice = 0;

        if (cart.items) {
            for (const item of cart.items) {
                totalItems += item.quantity;
                let itemPrice = Number(item.product.price);
                if (item.variation?.priceAdjustment) {
                    itemPrice += Number(item.variation.priceAdjustment);
                }
                totalPrice += itemPrice * item.quantity;
            }
        }

        return { cart, totalItems, totalPrice };
    }
}
