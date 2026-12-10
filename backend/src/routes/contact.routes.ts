import { Router } from "express";
import { z } from "zod";
import prisma from "../config/prisma.js";
import { notifyContact } from "../services/mail.service.js";

const router = Router();

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company_name: z.string().trim().max(150).optional(),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(20),
  message: z.string().trim().min(5).max(3000),
  preferred_contact: z.enum(["Email", "Phone"]).default("Phone"),
});

router.post("/", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.issues });
    return;
  }
  try {
    const saved = await prisma.contactSubmission.create({ data: parsed.data });
    void notifyContact(parsed.data); // fire and forget
    res.status(201).json({ message: "Thank you! We will get back to you shortly.", id: saved.id });
  } catch (error) {
    console.error("contact error:", error);
    res.status(500).json({ error: "Unable to send your message. Please call us." });
  }
});

export default router;
