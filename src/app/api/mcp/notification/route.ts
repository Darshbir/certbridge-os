import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt, mockId } from "@/lib/api-helpers";
import type { NotificationRequest, NotificationResponse } from "@/types/api";

const schema = z.object({
  recipient: z.string().min(1),
  subject: z.string().min(1),
  body: z.string().min(1),
  scheduledAt: z.string().min(1),
});

/**
 * Mock Notification MCP.
 * POST /api/mcp/notification — simulates sending a study reminder.
 */
export async function POST(req: Request) {
  await delay(randInt(100, 250));

  let body: NotificationRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as NotificationRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid request — need { recipient, subject, body, scheduledAt }." },
      { status: 400 },
    );
  }

  const response: NotificationResponse = {
    sent: true,
    messageId: mockId(),
  };

  // log for demo visibility
  console.log(
    `[MCP:notification] → ${body.recipient} | "${body.subject}" scheduled ${body.scheduledAt}`,
  );

  return NextResponse.json(response);
}
