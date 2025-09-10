import { models } from './index.js';

class ProductModel {
  static async findAll() {
    return await models.Product.findMany({
      include: {
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  static async findById(id) {
    return await models.Product.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true,
      },
    });
  }

  static async create(data) {
    return await models.Product.create({
      data: {
        name: data.name,
        price: parseFloat(data.price),
        categoryId: data.categoryId ? parseInt(data.categoryId) : null,
      },
      include: {
        category: true,
      },
    });
  }

  static async update(id, data) {
    return await models.Product.update({
      where: { id: parseInt(id) },
      data: {
        name: data.name,
        price: data.price ? parseFloat(data.price) : undefined,
        categoryId: data.categoryId ? parseInt(data.categoryId) : undefined,
      },
      include: {
        category: true,
      },
    });
  }

  static async delete(id) {
    return await models.Product.delete({
      where: { id: parseInt(id) },
    });
  }
}

module.exports = ProductModel;
