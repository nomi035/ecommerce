import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductDto {
    @ApiProperty({ example: 'T-Shirt', description: 'The name of the product' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'A comfortable cotton t-shirt', description: 'The description of the product' })
    @IsString()
    description: string;

    @ApiProperty({ example: 19.99, description: 'The price of the product' })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({ example: 100, description: 'The stock quantity of the product' })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    stock: number;

    @ApiProperty({ type: 'string', format: 'binary', description: 'Product image file', required: false })
    @IsOptional()
    image?: any;
}
