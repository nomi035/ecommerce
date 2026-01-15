import { IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCartItemDto {
    @ApiProperty({ example: 3, description: 'The new quantity for the cart item' })
    @IsInt()
    @Min(1)
    quantity: number;
}
