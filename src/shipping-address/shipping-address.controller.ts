import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ShippingAddressService } from './shipping-address.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateShippingAddressDto } from './dto/create-shipping-address.dto';

@ApiTags('Shipping Address')
@Controller('shipping-address')
export class ShippingAddressController {
    constructor(private readonly shippingAddressService: ShippingAddressService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new shipping address' })
    create(@Body() createShippingAddressDto: CreateShippingAddressDto) {
        return this.shippingAddressService.create(createShippingAddressDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all shipping addresses' })
    findAll() {
        return this.shippingAddressService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a shipping address by ID' })
    findOne(@Param('id') id: string) {
        return this.shippingAddressService.findOne(id);
    }
}
