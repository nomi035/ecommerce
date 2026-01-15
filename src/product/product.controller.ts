import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductVariationDto } from './dto/create-product-variation.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { FileUploadService } from '../file-upload/file-upload.service';

@ApiTags('Products')
@Controller('product')
export class ProductController {
    constructor(
        private readonly productService: ProductService,
        private readonly fileUploadService: FileUploadService,
    ) { }

    

    @Post()
    @ApiOperation({ summary: 'Create a new product with image upload (multipart/form-data)' })
    @ApiResponse({ status: 201, description: 'The product has been successfully created with image.' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'T-Shirt' },
                description: { type: 'string', example: 'A comfortable cotton t-shirt' },
                price: { type: 'number', example: 19.99 },
                stock: { type: 'number', example: 100 },
                image: { type: 'string', format: 'binary' },
                variations: {
                    type: 'string',
                    description: 'JSON stringified array of variations',
                    example: '[{"name":"Size","value":"Large","stock":50,"priceAdjustment":5}]',
                },
            },
            required: ['name', 'description', 'price', 'stock'],
        },
    })
    @UseInterceptors(FileInterceptor('image'))
    async createWithImage(
        @Body() createProductDto: CreateProductDto,
        @Body('variations') variationsJson: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        let imageUrl: string | undefined;
        if (file) {
            imageUrl = await this.fileUploadService.uploadFile(file);
        }

        // Parse variations from JSON string if provided (for multipart/form-data)
        if (variationsJson && typeof variationsJson === 'string') {
            try {
                createProductDto.variations = JSON.parse(variationsJson);
            } catch (e) {
                // If parsing fails, variations will remain undefined
            }
        }

        return this.productService.create(createProductDto, imageUrl);
    }

    @Get()
    @ApiOperation({ summary: 'Get all products' })
    @ApiResponse({ status: 200, description: 'Return all products with their variations.' })
    findAll() {
        return this.productService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a product by ID' })
    @ApiResponse({ status: 200, description: 'Return the product with its variations.' })
    @ApiResponse({ status: 404, description: 'Product not found.' })
    findOne(@Param('id') id: string) {
        return this.productService.findOne(+id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a product' })
    @ApiResponse({ status: 200, description: 'The product has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Product not found.' })
    update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        return this.productService.update(+id, updateProductDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a product' })
    @ApiResponse({ status: 200, description: 'The product has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Product not found.' })
    remove(@Param('id') id: string) {
        return this.productService.remove(+id);
    }

    // Variation endpoints (for adding/managing variations after product creation)
    @Post(':productId/variation')
    @ApiOperation({ summary: 'Add a variation to an existing product' })
    @ApiResponse({ status: 201, description: 'The variation has been successfully added.' })
    @ApiResponse({ status: 404, description: 'Product not found.' })
    addVariation(
        @Param('productId') productId: string,
        @Body() createVariationDto: CreateProductVariationDto,
    ) {
        return this.productService.addVariation(+productId, createVariationDto);
    }

    @Get(':productId/variations')
    @ApiOperation({ summary: 'Get all variations for a product' })
    @ApiResponse({ status: 200, description: 'Return all variations for the product.' })
    @ApiResponse({ status: 404, description: 'Product not found.' })
    getVariations(@Param('productId') productId: string) {
        return this.productService.getVariations(+productId);
    }

    @Get('variation/:variationId')
    @ApiOperation({ summary: 'Get a specific variation by ID' })
    @ApiResponse({ status: 200, description: 'Return the variation.' })
    @ApiResponse({ status: 404, description: 'Variation not found.' })
    getVariation(@Param('variationId') variationId: string) {
        return this.productService.getVariation(+variationId);
    }

    @Patch('variation/:variationId')
    @ApiOperation({ summary: 'Update a variation' })
    @ApiResponse({ status: 200, description: 'The variation has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Variation not found.' })
    updateVariation(
        @Param('variationId') variationId: string,
        @Body() updateDto: CreateProductVariationDto,
    ) {
        return this.productService.updateVariation(+variationId, updateDto);
    }

    @Delete('variation/:variationId')
    @ApiOperation({ summary: 'Delete a variation' })
    @ApiResponse({ status: 200, description: 'The variation has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Variation not found.' })
    removeVariation(@Param('variationId') variationId: string) {
        return this.productService.removeVariation(+variationId);
    }
}
