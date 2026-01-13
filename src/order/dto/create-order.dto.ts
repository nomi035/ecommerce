import { IsArray, IsInt, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class OrderItemDto {
    @ApiProperty({ example: 1, description: 'The ID of the product' })
    @IsInt()
    @IsNotEmpty()
    productId: number;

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
