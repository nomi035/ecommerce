import { IsInt, IsNotEmpty, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddToCartDto {
    @ApiProperty({ example: 1, description: 'The ID of the product to add' })
    @IsInt()
    @IsNotEmpty()
    productId: number;

    @ApiProperty({ example: 1, description: 'The ID of the product variation (optional)', required: false })
    @IsInt()
    @IsOptional()
    variationId?: number;

    @ApiProperty({ example: 2, description: 'The quantity to add', default: 1 })
    @IsInt()
    @Min(1)
    quantity: number;
}
