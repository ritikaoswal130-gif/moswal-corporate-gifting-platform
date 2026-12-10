import "dotenv/config";
import bcrypt from "bcrypt";
import prisma from "../src/config/prisma.js";

const ROLES = ["ADMIN", "STAFF", "CUSTOMER"];

async function main() {
  // 1. Roles (idempotent)
  for (const name of ROLES) {
    await prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  }
  console.log(`Roles ready: ${ROLES.join(", ")}`);

  // 2. First admin, from environment (never hardcoded)
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";

  if (!email || !password) {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set - skipping admin user.");
    return;
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
  }

  const adminRole = await prisma.role.findUniqueOrThrow({ where: { name: "ADMIN" } });
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    // Promote an existing account; never overwrite its password.
    await prisma.user.update({
      where: { email },
      data: { role_id: adminRole.id, status: "ACTIVE" },
    });
    console.log(`Existing user ${email} promoted to ADMIN (password unchanged).`);
    return;
  }

  await prisma.user.create({
    data: {
      name,
      email,
      password_hash: await bcrypt.hash(password, 12),
      role_id: adminRole.id,
    },
  });
  console.log(`Admin user created: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
