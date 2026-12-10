import type { Request, Response } from "express";

import {
  createRFQ,
  getAllRFQs,
  getRFQById,
} from "../services/rfq.service.js";

export async function submitRFQ(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const rfq = await createRFQ({
      userId: req.user.id,

      companyName: req.body.companyName,

      email: req.body.email,

      phone: req.body.phone,

      products: req.body.products,
    });

    res.status(201).json({
      success: true,
      rfqNumber: rfq.rfq_number,
      data: rfq,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to submit RFQ.",
    });
  }
}

export async function fetchRFQs(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const rfqs = await getAllRFQs(req.user.id);

    res.status(200).json(rfqs);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to fetch RFQs.",
    });
  }
}
export async function fetchRFQ(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const rfq = await getRFQById(String(req.params.id));

    // Only the owner or staff/admin may view a quote
    const isStaff = ["ADMIN", "STAFF"].includes(req.user.role);
    if (rfq && !isStaff && rfq.user_id !== req.user.id) {
      res.status(404).json({ message: "RFQ not found." });
      return;
    }

    if (!rfq) {
      res.status(404).json({
        message: "RFQ not found.",
      });

      return;
    }

    res.status(200).json(rfq);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to fetch RFQ.",
    });
  }
}