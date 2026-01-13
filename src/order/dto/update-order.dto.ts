import { PartialType } from '@nestjs/swagger';
import { CreateOrderDto } from './create-order.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { OrderStatus } from '../entities/order.entity';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
    @ApiProperty({ enum: OrderStatus, description: 'The status of the order', required: false })
    @IsEnum(OrderStatus)
    @IsOptional()
    status?: OrderStatus;
}
