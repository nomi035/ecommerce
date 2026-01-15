import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../product/entities/product.entity';
import { ProductVariation } from '../product/entities/product-variation.entity';
import { User } from '../user/entities/user.entity';

@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private readonly orderItemRepository: Repository<OrderItem>,
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        @InjectRepository(ProductVariation)
        private readonly variationRepository: Repository<ProductVariation>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async create(createOrderDto: CreateOrderDto, userId: number): Promise<Order> {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new NotFoundException(`User with ID ${userId} not found`);
        }

        const order = new Order();
        order.user = user;
        order.items = [];
        let totalAmount = 0;

        for (const itemDto of createOrderDto.items) {
            const product = await this.productRepository.findOne({ where: { id: itemDto.productId } });
            if (!product) {
                throw new NotFoundException(`Product with ID ${itemDto.productId} not found`);
            }

            let variation: ProductVariation | null = null;
            let itemPrice = Number(product.price);
            let stockToCheck = product.stock;

            // Handle variation if provided
            if (itemDto.variationId) {
                variation = await this.variationRepository.findOne({
                    where: { id: itemDto.variationId, product: { id: product.id } },
                });
                if (!variation) {
                    throw new NotFoundException(`Variation with ID ${itemDto.variationId} not found for product ${product.name}`);
                }
                // Use variation stock and adjust price
                stockToCheck = variation.stock;
                if (variation.priceAdjustment) {
                    itemPrice += Number(variation.priceAdjustment);
                }
            }

            if (stockToCheck < itemDto.quantity) {
                const itemName = variation ? `${product.name} (${variation.name}: ${variation.value})` : product.name;
                throw new BadRequestException(`Insufficient stock for ${itemName}`);
            }

            const orderItem = new OrderItem();
            orderItem.product = product;
            orderItem.variation = variation;
            orderItem.quantity = itemDto.quantity;
            orderItem.price = itemPrice;
            order.items.push(orderItem);

            totalAmount += itemPrice * itemDto.quantity;

            // Update stock
            if (variation) {
                variation.stock -= itemDto.quantity;
                await this.variationRepository.save(variation);
            } else {
                product.stock -= itemDto.quantity;
                await this.productRepository.save(product);
            }
        }

        order.totalAmount = totalAmount;
        return await this.orderRepository.save(order);
    }

    async findAll(): Promise<Order[]> {
        return await this.orderRepository.find({
            relations: ['items', 'items.product', 'items.variation', 'user'],
        });
    }

    async findOne(id: number): Promise<Order> {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['items', 'items.product', 'items.variation', 'user'],
        });
        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }

    async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
        const order = await this.findOne(id);

        if (updateOrderDto.status) {
            order.status = updateOrderDto.status;
        }

        return await this.orderRepository.save(order);
    }

    async remove(id: number): Promise<void> {
        const order = await this.findOne(id);
        await this.orderRepository.remove(order);
    }
}
