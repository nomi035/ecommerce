import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Cart')
@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) { }

    @Get(':userId')
    @ApiOperation({ summary: 'Get the cart for a user' })
    @ApiResponse({ status: 200, description: 'Return the cart with all items.' })
    @ApiResponse({ status: 404, description: 'User not found.' })
    getCart(@Param('userId') userId: string) {
        return this.cartService.getCart(+userId);
    }

    @Get(':userId/summary')
    @ApiOperation({ summary: 'Get cart summary with totals' })
    @ApiResponse({ status: 200, description: 'Return the cart with total items and total price.' })
    @ApiResponse({ status: 404, description: 'User not found.' })
    getCartSummary(@Param('userId') userId: string) {
        return this.cartService.getCartSummary(+userId);
    }

    @Post(':userId/add')
    @ApiOperation({ summary: 'Add an item to the cart' })
    @ApiResponse({ status: 201, description: 'The item has been added to the cart.' })
    @ApiResponse({ status: 404, description: 'User, product, or variation not found.' })
    addToCart(@Param('userId') userId: string, @Body() addToCartDto: AddToCartDto) {
        return this.cartService.addToCart(+userId, addToCartDto);
    }

    @Patch(':userId/item/:cartItemId')
    @ApiOperation({ summary: 'Update the quantity of a cart item' })
    @ApiResponse({ status: 200, description: 'The cart item has been updated.' })
    @ApiResponse({ status: 404, description: 'Cart item not found.' })
    updateCartItem(
        @Param('userId') userId: string,
        @Param('cartItemId') cartItemId: string,
        @Body() updateDto: UpdateCartItemDto,
    ) {
        return this.cartService.updateCartItem(+userId, +cartItemId, updateDto);
    }

    @Delete(':userId/item/:cartItemId')
    @ApiOperation({ summary: 'Remove an item from the cart' })
    @ApiResponse({ status: 200, description: 'The item has been removed from the cart.' })
    @ApiResponse({ status: 404, description: 'Cart item not found.' })
    removeFromCart(@Param('userId') userId: string, @Param('cartItemId') cartItemId: string) {
        return this.cartService.removeFromCart(+userId, +cartItemId);
    }

    @Delete(':userId/clear')
    @ApiOperation({ summary: 'Clear all items from the cart' })
    @ApiResponse({ status: 200, description: 'The cart has been cleared.' })
    @ApiResponse({ status: 404, description: 'User not found.' })
    clearCart(@Param('userId') userId: string) {
        return this.cartService.clearCart(+userId);
    }
}
