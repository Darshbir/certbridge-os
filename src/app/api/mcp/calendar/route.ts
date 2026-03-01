import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt, mockId } from "@/lib/api-helpers";
import type { CalendarBookRequest, CalendarBookResponse } from "@/types/api";

const schema = z.object({
  title: z.string().min(1),
  date: z.string().min(1),
  recurring: z.boolean().optional(),
});

/**
 * Mock Calendar MCP.
 * POST /api/mcp/calendar — books a study reminder slot.
 */
export async function POST(req: Request) {
  await delay(randInt(150, 350));

  let body: CalendarBookRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as CalendarBookRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid request — need { title, date }." },
      { status: 400 },
    );
  }

  const response: CalendarBookResponse = {
    confirmed: true,
    eventId: mockId(),
    message: `Study session "${body.title}" booked for ${body.date}${body.recurring ? " (recurring weekly)" : ""}.`,
  };

  return NextResponse.json(response);
}
