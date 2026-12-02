import { TRPCError } from "@trpc/server";
import { inquirySchema } from "@shared/inquiry";
import { publicProcedure, router } from "../_core/trpc";
import { createInquiry } from "../db";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS_PER_WINDOW = 6;
const attempts = new Map<string, number[]>();

/**
 * Small in-memory guard against form spam. A multi-instance deployment would
 * move this to shared storage, but it keeps the public endpoint from being
 * trivially hammered from a single network.
 */
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(timestamp => now - timestamp < WINDOW_MS);

  if (recent.length >= MAX_ATTEMPTS_PER_WINDOW) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);

  if (attempts.size > 5_000) {
    for (const [mapKey, timestamps] of attempts) {
      if (timestamps.every(timestamp => now - timestamp > WINDOW_MS)) {
        attempts.delete(mapKey);
      }
    }
  }

  return false;
}

export const inquiryRouter = router({
  submit: publicProcedure.input(inquirySchema).mutation(async ({ ctx, input }) => {
    // Honeypot field: bots that fill every input get a quiet success.
    if (input.website && input.website.trim().length > 0) {
      return { success: true as const };
    }

    // Behind the platform gateway every request shares the proxy socket, so
    // prefer the forwarded client address when the edge supplies one.
    const forwarded = ctx.req.headers["x-forwarded-for"];
    const forwardedIp = typeof forwarded === "string" ? forwarded.split(",")[0]?.trim() : undefined;
    const clientKey = forwardedIp || ctx.req.ip || ctx.req.socket.remoteAddress || "unknown";
    if (isRateLimited(clientKey)) {
      throw new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: "Too many inquiries from this network. Please try again in a few minutes.",
      });
    }

    try {
      const inquiryId = await createInquiry({
        name: input.name.trim(),
        company: input.company.trim(),
        email: input.email.trim().toLowerCase(),
        areaOfInterest: input.areaOfInterest,
        message: input.message.trim(),
      });

      return { success: true as const, reference: `OMP-${String(inquiryId).padStart(4, "0")}` };
    } catch (error) {
      console.error("[Inquiry] Failed to save inquiry:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message:
          "We couldn't send your inquiry just now. Please try again, or email hello@omphixdigital.co.za directly.",
      });
    }
  }),
});
