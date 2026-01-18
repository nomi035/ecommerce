import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ShippingAddress } from './entities/shipping-address.entity';
import { CreateShippingAddressDto } from './dto/create-shipping-address.dto';

@Injectable()
export class ShippingAddressService {
    constructor(
        @InjectRepository(ShippingAddress)
        private shippingAddressRepository: Repository<ShippingAddress>,
    ) { }

    async create(createShippingAddressDto: CreateShippingAddressDto) {
        const shippingAddress = this.shippingAddressRepository.create(createShippingAddressDto);
        return await this.shippingAddressRepository.save(shippingAddress);
    }

    async findAll() {
        return await this.shippingAddressRepository.find();
    }

    async findOne(id: string) {
        return await this.shippingAddressRepository.findOne({ where: { id } as any });
    }
}
