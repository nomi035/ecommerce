import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductVariationDto {
    @ApiProperty({ example: 'Size', description: 'The name of the variation (e.g., Size, Color)' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Large', description: 'The value of the variation (e.g., Large, Red)' })
    @IsString()
    value: string;

    @ApiProperty({ example: 5.00, description: 'Additional price adjustment for this variation', required: false })
    @Type(() => Number)
    @IsNumber()
    @IsOptional()
    @Min(0)
    priceAdjustment?: number;

    @ApiProperty({ example: 50, description: 'Stock quantity for this variation' })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    stock: number;

    @ApiProperty({ example: 'SKU-001-L', description: 'SKU for this variation', required: false })
    @IsString()
    @IsOptional()
    sku?: string;
}
