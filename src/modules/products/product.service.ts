import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './interface/product.interface';
import { products } from './data/product';

@Injectable()
export class ProductService {
  create(product: CreateProductDto): Product {
    const lastId = products.length > 0 ? products[products.length - 1].id : 0;
    const newId = lastId + 1;

    const newProduct: Product = {
      id: newId,
      description: product.description || '',
      discount: product.discount || 0,
      ...product,
    };

    products.push(newProduct);
    return newProduct;
  }

  findAll(): Product[] {
    return products;
  }

  findOne(id: number): Product {
    const product = products.find((product) => product.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    products[productIndex] = {
      ...products[productIndex],
      ...updateProductDto,
    };

    return products[productIndex];
  }

  remove(id: number): boolean {
    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    products.splice(productIndex, 1);
    return true;
  }
}
