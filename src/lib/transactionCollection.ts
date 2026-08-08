import { pb } from "./pocketbase";
import { logger } from "./logger";

export async function ensureTransactionCollection(): Promise<void> {
  try {
    const collections = await pb.collections.getFullList();
    const exists = collections.some((c) => c.name === "transactions");
    if (exists) {
      logger.info("Transaction collection already exists");
      return;
    }

    const collection = await pb.collections.create({
      name: "transactions",
      type: "base",
      schema: [
        {
          name: "type",
          type: "text",
          required: true,
        },
        {
          name: "amount",
          type: "number",
          required: true,
        },
        {
          name: "category",
          type: "text",
          required: true,
        },
        {
          name: "date",
          type: "date",
          required: true,
        },
        {
          name: "note",
          type: "text",
          required: false,
        },
        {
          name: "userId",
          type: "relation",
          required: true,
          options: {
            collectionId: "users",
            maxSelect: 1,
          },
        },
      ],
    });

    logger.info("Transaction collection created", { id: collection.id });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error ensuring transaction collection";
    logger.error("Failed to ensure transaction collection", e);
    throw new Error(`Failed to ensure transaction collection: ${message}`);
  }
}
