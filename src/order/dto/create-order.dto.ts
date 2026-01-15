import { IsArray, IsInt, IsNotEmpty, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class OrderItemDto {
    @ApiProperty({ example: 1, description: 'The ID of the product' })
    @IsInt()
    @IsNotEmpty()
    productId: number;

    @ApiProperty({ example: 1, description: 'The ID of the product variation (optional)', required: false })
    @IsInt()
    @IsOptional()
    variationId?: number;

    @ApiProperty({ example: 2, description: 'The quantity of the product' })
    @IsInt()
    @IsNotEmpty()
    quantity: number;
}

export class CreateOrderDto {
    @ApiProperty({ type: [OrderItemDto], description: 'List of products to order' })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OrderItemDto)
    items: OrderItemDto[];
}
