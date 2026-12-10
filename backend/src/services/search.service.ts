import { PrismaClient, Prisma } from '@prisma/client';

import prisma from "../config/prisma.js";

export class SearchService {
  /**
   * Abstraction layer for Product Search.
   * Currently uses basic ILIKE matching via Prisma.
   * Designed to be swapped with PostgreSQL Full Text Search (to_tsvector) in the future without altering the API.
   */
  static async searchProducts(query: string): Promise<Prisma.ProductWhereInput> {
    if (!query || query.trim() === '') {
      return {};
    }

    // Future enhancement: Replace with raw SQL FTS query or Prisma FTS feature
    return {
      name: { contains: query, mode: 'insensitive' }
    };
  }
}
