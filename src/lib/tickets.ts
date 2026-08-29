export const TICKET_CATEGORIES = [
  "account",
  "hardware",
  "software",
  "network",
  "other",
] as const;

export const TICKET_PRIORITIES = ["low", "medium", "high"] as const;

export const TICKET_STATUSES = ["open", "in_progress", "resolved"] as const;

export type TicketCategory = (typeof TICKET_CATEGORIES)[number];
export type TicketPriority = (typeof TICKET_PRIORITIES)[number];
export type TicketStatus = (typeof TICKET_STATUSES)[number];

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  requester: string;
  createdAt: string;
}

export interface NewTicketInput {
  title?: unknown;
  description?: unknown;
  category?: unknown;
  priority?: unknown;
  requester?: unknown;
}

// The store lives on globalThis so its contents survive Next.js dev-mode module
// reloads (HMR) within a single running server process. It is intentionally
// in-memory: this is a starter portal, so tickets reset when the server
// restarts. Swap this module for a database layer when persistence is needed.
const globalStore = globalThis as unknown as { __itPortalTickets?: Ticket[] };

function seed(): Ticket[] {
  return [
    {
      id: "TICK-1001",
      title: "Cannot access KTH VPN from off-campus",
      description:
        "The VPN client rejects my credentials when I connect from home, but works on campus.",
      category: "network",
      priority: "high",
      status: "in_progress",
      requester: "anna.svensson@kth.se",
      createdAt: "2026-08-27T09:12:00.000Z",
    },
    {
      id: "TICK-1002",
      title: "Request Adobe Creative Cloud license",
      description:
        "Need a Creative Cloud license for the architecture course project work.",
      category: "software",
      priority: "medium",
      status: "open",
      requester: "erik.lindqvist@kth.se",
      createdAt: "2026-08-28T14:03:00.000Z",
    },
  ];
}

function store(): Ticket[] {
  if (!globalStore.__itPortalTickets) {
    globalStore.__itPortalTickets = seed();
  }
  return globalStore.__itPortalTickets;
}

export function listTickets(): Ticket[] {
  return [...store()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  value?: {
    title: string;
    description: string;
    category: TicketCategory;
    priority: TicketPriority;
    requester: string;
  };
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export function validateNewTicket(input: NewTicketInput): ValidationResult {
  const errors: string[] = [];

  if (!isNonEmptyString(input.title)) {
    errors.push("title is required");
  }
  if (!isNonEmptyString(input.description)) {
    errors.push("description is required");
  }
  if (!isNonEmptyString(input.requester)) {
    errors.push("requester is required");
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.requester.trim())) {
    errors.push("requester must be a valid email address");
  }
  if (!TICKET_CATEGORIES.includes(input.category as TicketCategory)) {
    errors.push(`category must be one of: ${TICKET_CATEGORIES.join(", ")}`);
  }
  if (!TICKET_PRIORITIES.includes(input.priority as TicketPriority)) {
    errors.push(`priority must be one of: ${TICKET_PRIORITIES.join(", ")}`);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    value: {
      title: (input.title as string).trim(),
      description: (input.description as string).trim(),
      category: input.category as TicketCategory,
      priority: input.priority as TicketPriority,
      requester: (input.requester as string).trim(),
    },
  };
}

let counter = 1002;

export function createTicket(input: NewTicketInput): Ticket {
  const result = validateNewTicket(input);
  if (!result.valid || !result.value) {
    throw new Error(`Invalid ticket: ${result.errors.join("; ")}`);
  }

  counter += 1;
  const ticket: Ticket = {
    id: `TICK-${counter}`,
    ...result.value,
    status: "open",
    createdAt: new Date().toISOString(),
  };

  store().unshift(ticket);
  return ticket;
}
