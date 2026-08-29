"use client";

import { useEffect, useState } from "react";
import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  type Ticket,
} from "@/lib/tickets";
import styles from "./tickets.module.css";

interface FormState {
  title: string;
  description: string;
  category: string;
  priority: string;
  requester: string;
}

const emptyForm: FormState = {
  title: "",
  description: "",
  category: "account",
  priority: "medium",
  requester: "",
};

const statusLabels: Record<Ticket["status"], string> = {
  open: "Open",
  in_progress: "In progress",
  resolved: "Resolved",
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [justCreated, setJustCreated] = useState<string | null>(null);

  async function loadTickets() {
    const res = await fetch("/api/tickets");
    const data = await res.json();
    setTickets(data.tickets ?? []);
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      const res = await fetch("/api/tickets");
      const data = await res.json();
      if (!active) return;
      setTickets(data.tickets ?? []);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors([]);
    setJustCreated(null);

    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors(data.details ?? [data.error ?? "Something went wrong"]);
      setSubmitting(false);
      return;
    }

    setJustCreated(data.ticket.id);
    setForm(emptyForm);
    setSubmitting(false);
    await loadTickets();
  }

  return (
    <div className={styles.layout}>
      <section className={styles.formSection}>
        <h1>Submit a support ticket</h1>
        <p className={styles.subtitle}>
          Describe your IT issue and our team will pick it up.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.field}>
            <span>Title</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Short summary of the issue"
            />
          </label>

          <label className={styles.field}>
            <span>Description</span>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              placeholder="What happened? What have you tried?"
            />
          </label>

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Category</span>
              <select
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
              >
                {TICKET_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>Priority</span>
              <select
                value={form.priority}
                onChange={(e) => update("priority", e.target.value)}
              >
                {TICKET_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className={styles.field}>
            <span>Your KTH email</span>
            <input
              type="email"
              value={form.requester}
              onChange={(e) => update("requester", e.target.value)}
              placeholder="you@kth.se"
            />
          </label>

          {errors.length > 0 && (
            <ul className={styles.errors}>
              {errors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          )}

          {justCreated && (
            <p className={styles.success} role="status">
              Ticket {justCreated} created successfully.
            </p>
          )}

          <button
            type="submit"
            className={styles.submit}
            disabled={submitting}
          >
            {submitting ? "Submitting…" : "Submit ticket"}
          </button>
        </form>
      </section>

      <section className={styles.listSection}>
        <h2>Recent tickets</h2>
        {loading ? (
          <p className={styles.subtitle}>Loading…</p>
        ) : tickets.length === 0 ? (
          <p className={styles.subtitle}>No tickets yet.</p>
        ) : (
          <ul className={styles.ticketList}>
            {tickets.map((ticket) => (
              <li
                key={ticket.id}
                className={`${styles.ticket} ${
                  ticket.id === justCreated ? styles.highlight : ""
                }`}
              >
                <div className={styles.ticketHead}>
                  <span className={styles.ticketId}>{ticket.id}</span>
                  <span
                    className={`${styles.badge} ${styles[`status_${ticket.status}`]}`}
                  >
                    {statusLabels[ticket.status]}
                  </span>
                </div>
                <h3>{ticket.title}</h3>
                <p className={styles.ticketDesc}>{ticket.description}</p>
                <div className={styles.ticketMeta}>
                  <span className={`${styles.badge} ${styles[`prio_${ticket.priority}`]}`}>
                    {ticket.priority}
                  </span>
                  <span className={styles.metaTag}>{ticket.category}</span>
                  <span className={styles.requester}>{ticket.requester}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
