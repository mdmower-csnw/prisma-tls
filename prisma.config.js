// @ts-check

import path from "node:path";
import { defineConfig } from "prisma/config";

// Intentionally hard-coding a realistic connection string (aside from
// username/password) for visibility.
const csUrl = new URL(
  "postgresql://beep:boop@localhost:5432/beep?schema=public"
);
csUrl.searchParams.set("sslmode", "require");
csUrl.searchParams.set("sslaccept", "strict");

// Changing this to sslrootcert results in TLS error due to OS not trusting
// certificate, unless the certificate is added to the OS trusted CAs.
csUrl.searchParams.set(
  "sslcert",
  path.join(import.meta.dirname, "./prisma/localhost-root.crt")
);

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx src/seed.ts",
  },
  datasource: {
    url: csUrl.href,
  },
});
