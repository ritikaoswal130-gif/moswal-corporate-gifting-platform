import { PrismaClient, Prisma } from '@prisma/client';

import prisma from "../config/prisma.js";

export class ProductService {
  /**
   * Retrieves products based on dynamic filters
   */
  static async getProducts(filters: any) {
    const { page = 1, limit = 20, search, category, tags, occasions, featured, minMoq, sort, minPrice, maxPrice, minRating } = filters;
    const take = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

    // Build Where Clause
    const where: Prisma.ProductWhereInput = { active: true };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { short_description: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (category) {
      where.category = { slug: category };
    }
    if (featured === 'true') {
      where.featured = true;
    }
    if (minPrice || maxPrice) {
      where.price_min = {
        ...(minPrice ? { gte: Number(minPrice) } : {}),
        ...(maxPrice ? { lte: Number(maxPrice) } : {}),
      };
    }
    if (minRating) {
      where.avg_rating = { gte: Number(minRating) };
    }
    if (minMoq) {
      where.moq = { gte: parseInt(minMoq) };
    }
    
    // Tag filtering (requires matching at least one tag)
    if (tags) {
      const tagList = tags.split(',');
      where.tags = {
        some: { tag: { name: { in: tagList } } }
      };
    }

    // Occasion filtering
    if (occasions) {
      const occList = occasions.split(',');
      where.occasions = {
        some: { occasion: { name: { in: occList } } }
      };
    }

    // Determine Sorting
    let orderBy: Prisma.ProductOrderByWithRelationInput = { created_at: 'desc' };
    if (sort === 'alphabetical') orderBy = { name: 'asc' };
    if (sort === 'featured') orderBy = { featured: 'desc' };
    // products without a price always sort last
    if (sort === 'price_asc') orderBy = { price_min: { sort: 'asc', nulls: 'last' } };
    if (sort === 'price_desc') orderBy = { price_min: { sort: 'desc', nulls: 'last' } };
    if (sort === 'rating') orderBy = { avg_rating: 'desc' };
    // 'popular' would require sorting by RFQ item count, which is more complex. For now, fallback to newest.

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          category: { select: { name: true, slug: true } },
          images: { where: { is_primary: true }, select: { url: true, alt_text: true } }
        }
      }),
      prisma.product.count({ where })
    ]);

    return { products, total, page: Number(page), limit: Number(limit) };
  }

  /**
   * Retrieves a single product by Slug
   */
  static async getProductBySlug(slug: string) {
    return prisma.product.findUnique({
      where: { slug, active: true },
      include: {
        category: { select: { name: true, slug: true } },
        brand: { select: { name: true } },
        images: { orderBy: { display_order: 'asc' } },
        tags: { include: { tag: true } },
        occasions: { include: { occasion: true } }
      }
    });
  }

  /**
   * Retrieves related products
   */
  static async getRelatedProducts(categoryId: string, excludeProductId: string, limit: number = 4) {
    return prisma.product.findMany({
      where: {
        active: true,
        category_id: categoryId,
        id: { not: excludeProductId }
      },
      take: limit,
      include: {
        images: { where: { is_primary: true }, select: { url: true, alt_text: true } }
      }
    });
  }

  /**
   * Creates a new product (Admin)
   */
  static async createProduct(data: any, adminId: string) {
    // Nested writes for tags and occasions
    const tagConnectOrCreate = data.tags?.map((tagName: string) => ({
      tag: { connectOrCreate: { where: { name: tagName }, create: { name: tagName } } }
    })) || [];

    const occasionConnectOrCreate = data.occasions?.map((occName: string) => ({
      occasion: { connectOrCreate: { where: { name: occName }, create: { name: occName } } }
    })) || [];

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        short_description: data.short_description,
        category_id: data.category_id,
        moq: data.moq,
        featured: data.featured,
        active: data.active,
        customization_options: data.customization_options,
        tags: { create: tagConnectOrCreate },
        occasions: { create: occasionConnectOrCreate },
        images: { create: data.images || [] }
      }
    });

    // Audit Log
    await prisma.auditLog.create({
      data: {
        user_id: adminId,
        action: 'CREATE_PRODUCT',
        entity: 'PRODUCT',
        entity_id: product.id
      }
    });

    return product;
  }

  /**
   * Soft Deletes a product (Admin)
   */
  static async softDeleteProduct(id: string, adminId: string) {
    const product = await prisma.product.update({
      where: { id },
      data: { active: false }
    });

    await prisma.auditLog.create({
      data: {
        user_id: adminId,
        action: 'SOFT_DELETE_PRODUCT',
        entity: 'PRODUCT',
        entity_id: id
      }
    });

    return product;
  }
}
