import { z } from "zod";

/** Longest reason a user may type (FR-DPR-02). */
export const MAX_REASON_LENGTH = 500;

/**
 * The only free text the API accepts: a reason (cancel, reschedule, undo, …), up to 500 characters.
 * There is no field for medical notes (FR-DPR-02); other text fields are short and named.
 */
export const reasonText = z.string().trim().min(1).max(MAX_REASON_LENGTH);
