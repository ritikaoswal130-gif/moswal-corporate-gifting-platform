import prisma from "../config/prisma.js";
import { notifyNewRFQ } from "./mail.service.js";

interface ProductInput {
  product: string;
  quantity: number;
}

interface CreateRFQInput {
  userId: string;
  companyName: string;
  email: string;
  phone: string;
  products: ProductInput[];
}

export async function createRFQ(data: CreateRFQInput) {
  const latestRFQ = await prisma.rFQ.findFirst({
    orderBy: {
      created_at: "desc",
    },
    select: {
      rfq_number: true,
    },
  });

  let nextNumber = 1;

  if (latestRFQ) {
    nextNumber =
      Number(latestRFQ.rfq_number.split("-")[2]) + 1;
  }

  const rfqNumber = `RFQ-${new Date().getFullYear()}-${String(
    nextNumber
  ).padStart(4, "0")}`;

  const rfq = await prisma.rFQ.create({
    data: {
      user_id: data.userId,
        
      rfq_number: rfqNumber,

      guest_company: data.companyName,

      guest_email: data.email,

      guest_phone: data.phone,

      status: "SUBMITTED",

      items: {
        create: data.products.map((item) => ({
          product_name: item.product,
          quantity: item.quantity,
        })),
      },
    },

    include: {
      items: true,
    },
  });

  void notifyNewRFQ(rfq); // email the owner; never blocks or fails the request
  return rfq;
}

export async function getAllRFQs(userId: string) {
  return prisma.rFQ.findMany({
    where: {
      user_id: userId,
    },

    include: {
      items: true,
    },

    orderBy: {
      created_at: "desc",
    },
  });
}

export async function getRFQById(id: string) {
  return prisma.rFQ.findUnique({
    where: {
      id,
    },

    include: {
      items: true,
    },
  });
}