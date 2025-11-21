import path from "node:path";
import { PrismaClient } from "./prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Intentionally hard-coding a realistic connection string (aside from
// username/password) for visibility.
const csUrl = new URL(
  "postgresql://beep:boop@localhost:5432/beep?schema=public"
);
csUrl.searchParams.set("sslmode", "require");
csUrl.searchParams.set("sslaccept", "strict");

// Changing this to sslcert always results in TLS error due to OS not trusting
// certificate, even if the certificate is added to the OS trusted CAs.
csUrl.searchParams.set(
  "sslrootcert",
  path.join(import.meta.dirname, "../../prisma/localhost-root.crt")
);

const adapter = new PrismaPg({ connectionString: csUrl.href });
export const prisma = new PrismaClient({ adapter });
