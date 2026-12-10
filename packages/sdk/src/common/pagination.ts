import { z } from "zod";

/** Largest page a list endpoint returns (Technical Design §6.1). */
export const MAX_PAGE_SIZE = 100;

/** Query of every list endpoint: `?cursor=&limit=`. Extend it with the list's own filters. */
export const pageQuery = z.strictObject({
  cursor: z.string().max(200).optional(),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(20),
});

export type PageQuery = z.infer<typeof pageQuery>;

/** Response of every list endpoint: `{ items, nextCursor }`; `nextCursor` is null on the last page. */
export function page<T extends z.ZodType>(item: T) {
  return z.object({
    items: z.array(item),
    nextCursor: z.string().nullable(),
  });
}
