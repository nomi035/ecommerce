import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductVariationDto } from './dto/create-product-variation.dto';
import { Product } from './entities/product.entity';
import { ProductVariation } from './entities/product-variation.entity';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        @InjectRepository(ProductVariation)
        private readonly variationRepository: Repository<ProductVariation>,
        private readonly dataSource: DataSource,
    ) { }

    async create(createProductDto: CreateProductDto, imageUrl?: string): Promise<Product> {
        const { variations, ...productData } = createProductDto;

        // Use transaction to ensure product and variations are created atomically
        return await this.dataSource.transaction(async (manager) => {
            // Create and save the product
            const product = manager.create(Product, {
                ...productData,
                imageUrl,
            });
            const savedProduct = await manager.save(Product, product);

            // Create and save variations if provided
            if (variations && variations.length > 0) {
                const variationEntities = variations.map((variationDto) =>
                    manager.create(ProductVariation, {
                        ...variationDto,
                        product: savedProduct,
                    }),
                );
                await manager.save(ProductVariation, variationEntities);
            }

            // Return the product with variations
            return await manager.findOne(Product, {
                where: { id: savedProduct.id },
                relations: ['variations'],
            });
        });
    }

    async findAll(): Promise<Product[]> {
        return await this.productRepository.find({ relations: ['variations'] });
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: ['variations'],
        });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.findOne(id);
        Object.assign(product, updateProductDto);
        return await this.productRepository.save(product);
    }

    async remove(id: number): Promise<void> {
        const product = await this.findOne(id);
        await this.productRepository.remove(product);
    }

    // Variation methods
    async addVariation(productId: number, createVariationDto: CreateProductVariationDto): Promise<ProductVariation> {
        const product = await this.findOne(productId);
        const variation = this.variationRepository.create({
            ...createVariationDto,
            product,
        });
        return await this.variationRepository.save(variation);
    }

    async getVariations(productId: number): Promise<ProductVariation[]> {
        const product = await this.findOne(productId);
        return await this.variationRepository.find({ where: { product: { id: product.id } } });
    }

    async getVariation(variationId: number): Promise<ProductVariation> {
        const variation = await this.variationRepository.findOne({
            where: { id: variationId },
            relations: ['product'],
        });
        if (!variation) {
            throw new NotFoundException(`Variation with ID ${variationId} not found`);
        }
        return variation;
    }

    async updateVariation(variationId: number, updateDto: Partial<CreateProductVariationDto>): Promise<ProductVariation> {
        const variation = await this.getVariation(variationId);
        Object.assign(variation, updateDto);
        return await this.variationRepository.save(variation);
    }

    async removeVariation(variationId: number): Promise<void> {
        const variation = await this.getVariation(variationId);
        await this.variationRepository.remove(variation);
    }
}
