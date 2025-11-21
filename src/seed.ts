import { prisma } from "./db/prisma-client";

await prisma.myTable.upsert({
  create: {
    id: "f3301d3a-ae1d-4c0c-8b6f-53a8320e7d51",
    name: "item",
  },
  update: {
    name: "item",
  },
  where: {
    id: "f3301d3a-ae1d-4c0c-8b6f-53a8320e7d51",
  },
});
