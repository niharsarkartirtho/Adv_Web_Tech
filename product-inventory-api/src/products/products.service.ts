import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entities/product.entity.js';
import { ILike, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { PartialUpdateProductDto } from './dto/partail-update-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';


@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Products)
        private productRepo: Repository<Products>,
    ) {}

    async create(CreateProductDto:CreateProductDto){
        const product = this.productRepo.create(CreateProductDto);
        const saveProduct = await this.productRepo.save(product);

        return{
            message:"product created succesfully",
            data:saveProduct,
        }
    }

    async findAll(){
        const product = await this.productRepo.find({
            order:{
                createdAt:'DESC',
            },
        });

        return{
            messagge:"all products found",
            count:product.length,
            data:product,
        };
    }

    async findOne(id:number){
        const productById = await this.productRepo.findOne({
            where:{id},
        });
        if(!productById){
            throw new NotFoundException(`product by id ${id} not found`);
        }

        return{
            message: `product by id ${id} found`,
            data:productById,
        };
    }
    async update(id:number,PartialUpdateProductDto:PartialUpdateProductDto){
        const PartialUpdateProdById = await this.productRepo.update(id,PartialUpdateProductDto);
        
        return {
            message:`update prodcut by id: ${id} succesfull`,
            data : PartialUpdateProdById,
        };
    }
    async replace(id:number,UpdateProductDto:UpdateProductDto){
        const FullUpdateProdById = await this.productRepo.save({ id, ...UpdateProductDto });{
        
            return{
                message:"Fully updated product by id",
                data:FullUpdateProdById,
            };
        }
    }

    async remove(id:number){
        const DeleteProdById = await this.productRepo.delete(id);
        if(!DeleteProdById){
            throw new NotFoundException(`couldn't deleted product with id ${id}`);
        }
        return{
            message:`deleted product with id: ${id}`,
        };
    }

    async findByCategory(category:string){
        const FindProdByCate = await this.productRepo.find({
            where: {category}
        });
        if(!FindProdByCate){
            throw new NotFoundException("product searched by category exception");
        }
        return {
            mesage: `found products searched by category: ${category}`,
            count:FindProdByCate.length,
            data:FindProdByCate,
        };
    }

    async search(keyword:string){
        const products = await this.productRepo.find({
            where:{name:ILike(`%${keyword}%`)},
        });
        return {
            message:`searched product that contains keyword: ${keyword}`,
            count: products.length,
            data : products,
        };
    }
    async toggleActive(id:number){
        const product = await this.productRepo.findOne({
            where:{id},
        });

        if(!product){
            throw new NotFoundException(`product by id ${id} not found`);
        }

        product.isActive = !product.isActive;
        const saveProduct = await this.productRepo.save(product);

        return {
            message: `products isActive is toggled for id: ${id}`,
            data:saveProduct,
        };
    }
     
}
