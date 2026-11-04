import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query ,Put, Delete} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { PartialUpdateProductDto } from './dto/partail-update-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post("create")
  async create(@Body() body : CreateProductDto){
    return await this.productsService.create(body);
  }

  @Get("getall")
  async getAllProducts(){
    return await this.productsService.findAll();
  }

  @Get('search')
  async getByNameKeyword(@Query("keyword") keyword:string){
    return await this.productsService.search(keyword);
  }

  @Get("category/:cat")
  async getProductByCat(@Param('cat') cat:string){
    return await this.productsService.findByCategory(cat);
  }
  
  @Get(":id")
  async getProductsById(@Param('id', ParseIntPipe) id: number){
    return await this.productsService.findOne(id);
  }

  @Patch(':id')
  async PartialUpdtProdById(@Param('id',ParseIntPipe) id:number , @Body() dto:PartialUpdateProductDto ){
    return await this.productsService.update(id,dto);
  }

  @Put(':id')
  async FullUpdtProdById(@Param('id', ParseIntPipe) id: number , @Body() dto:UpdateProductDto){
    return await this.productsService.replace(id,dto);
  }

  @Delete(':id')
  async DeleteProdByid(@Param('id',ParseIntPipe) id: number){
    return await this.productsService.remove(id);
  }

  @Patch('toggle/:id')
  async toggleActivityById(@Param('id', ParseIntPipe) id: number){
    return await this.productsService.toggleActive(id);
  }
}
