import { NextResponse } from "next/server";
import {
  createTicket,
  listTickets,
  validateNewTicket,
  type NewTicketInput,
} from "@/lib/tickets";

export async function GET() {
  return NextResponse.json({ tickets: listTickets() });
}

export async function POST(request: Request) {
  let body: NewTicketInput;
  try {
    body = (await request.json()) as NewTicketInput;
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  const result = validateNewTicket(body);
  if (!result.valid) {
    return NextResponse.json(
      { error: "Validation failed", details: result.errors },
      { status: 400 },
    );
  }

  const ticket = createTicket(body);
  return NextResponse.json({ ticket }, { status: 201 });
}
