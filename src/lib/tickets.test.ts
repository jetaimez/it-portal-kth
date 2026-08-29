import { describe, expect, it } from "vitest";
import { createTicket, listTickets, validateNewTicket } from "./tickets";

describe("validateNewTicket", () => {
  it("accepts a well-formed ticket", () => {
    const result = validateNewTicket({
      title: "Printer offline",
      description: "The library printer will not come online.",
      category: "hardware",
      priority: "low",
      requester: "student@kth.se",
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.value?.title).toBe("Printer offline");
  });

  it("reports missing required fields", () => {
    const result = validateNewTicket({});
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("title is required");
    expect(result.errors).toContain("description is required");
    expect(result.errors).toContain("requester is required");
  });

  it("rejects an invalid email", () => {
    const result = validateNewTicket({
      title: "x",
      description: "y",
      category: "software",
      priority: "high",
      requester: "not-an-email",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("requester must be a valid email address");
  });

  it("rejects an unknown category and priority", () => {
    const result = validateNewTicket({
      title: "x",
      description: "y",
      category: "banana",
      priority: "urgent",
      requester: "a@b.co",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.startsWith("category must be"))).toBe(
      true,
    );
    expect(result.errors.some((e) => e.startsWith("priority must be"))).toBe(
      true,
    );
  });
});

describe("createTicket", () => {
  it("creates a ticket, defaults status to open, and lists it first", () => {
    const before = listTickets().length;
    const ticket = createTicket({
      title: "Wi-Fi drops in D-building",
      description: "eduroam keeps disconnecting on the third floor.",
      category: "network",
      priority: "medium",
      requester: "teacher@kth.se",
    });

    expect(ticket.id).toMatch(/^TICK-\d+$/);
    expect(ticket.status).toBe("open");
    expect(new Date(ticket.createdAt).toString()).not.toBe("Invalid Date");

    const after = listTickets();
    expect(after.length).toBe(before + 1);
    expect(after[0].id).toBe(ticket.id);
  });

  it("throws on invalid input", () => {
    expect(() => createTicket({ title: "" })).toThrow(/Invalid ticket/);
  });
});
