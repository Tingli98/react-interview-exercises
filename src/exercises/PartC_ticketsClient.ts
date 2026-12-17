import type { Ticket, TicketStatus } from '../types';

export async function getTickets(status?: string, page = 1): Promise<Ticket[]> {
  try {
    const res = await fetch(`/api/tickets?status=${status}&page=${page}`);
    const data: any = await res.json();
    return data.items as Ticket[];
  } catch (e) {
    console.log(e);
    return [];
  }
}

export function groupByStatus(tickets: Ticket[]) {
  const result = {} as Record<TicketStatus, Ticket[]>;
  tickets.forEach(async (t) => {
    result[t.status].push(t);
  });
  return result;
}

export function sortByDate(tickets: Ticket[]) {
  return tickets.sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
}
