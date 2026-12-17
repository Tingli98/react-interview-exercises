// In-browser stand-in for the back end. You do not need to read or change this file.
//
// It answers two endpoints:
//   GET /api/users?q=ann
//       -> [{ id, name }]
//   GET /api/tickets?status=Open&page=1&pageSize=10   (status is optional)
//       -> { items, total, page, pageSize }
//
// Responses take a random amount of time, as a real network does.

import type { PagedResult, Ticket, TicketStatus } from './types';

interface User {
  id: number;
  name: string;
}

export const mockSettings = {
  failRequests: false,
  slowNetwork: false,
};

// ---- request counter (shown in the page header) ----

let requestCount = 0;
const listeners = new Set<() => void>();

export function subscribeToRequestCount(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getRequestCount() {
  return requestCount;
}

export function resetRequestCount() {
  requestCount = 0;
  listeners.forEach((l) => l());
}

function countRequest() {
  requestCount += 1;
  listeners.forEach((l) => l());
}

// ---- data ----

const USERS: User[] = [
  'Ana Torres', 'Andrew Kim', 'Anna Schmidt', 'Ben Carter', 'Bianca Rossi',
  'Carlos Mendez', 'Chen Wei', 'Daniela Ruiz', 'David Okafor', 'Elena Petrova',
  'Marcus Lee', 'Maria Santos', 'Mark Jensen', 'Priya Nair', 'Sofia Alvarez',
].map((name, i) => ({ id: i + 1, name }));

const STATUSES: TicketStatus[] = ['Open', 'InProgress', 'Closed'];

const SUBJECTS = [
  'Cannot sign in', 'Invoice total is wrong', 'Export to CSV fails',
  'Page loads slowly', 'Password reset email missing', 'Report shows old data',
  'Upload stuck at 99%', 'Search returns nothing', 'Wrong time zone on dashboard',
  'Notification sent twice',
];

const TICKETS: Ticket[] = Array.from({ length: 37 }, (_, i) => ({
  id: 1000 + i,
  title: `${SUBJECTS[i % SUBJECTS.length]} (#${1000 + i})`,
  status: STATUSES[(i * 7) % 3],
  createdAt: new Date(Date.UTC(2026, 10, 1 + ((i * 5) % 40), 9 + (i % 8))).toISOString(),
}));

// ---- helpers ----

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function wait(signal?: AbortSignal | null) {
  const ms = mockSettings.slowNetwork
    ? 1500 + Math.random() * 1500
    : 150 + Math.random() * 450;

  return new Promise<void>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException('The operation was aborted.', 'AbortError'));
    };
    if (signal?.aborted) {
      abort();
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', abort, { once: true });
  });
}

function getUsers(url: URL) {
  const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
  return json(USERS.filter((u) => u.name.toLowerCase().includes(q)));
}

function getTickets(url: URL) {
  const status = url.searchParams.get('status');
  const page = Number(url.searchParams.get('page') ?? '1');
  const pageSize = Number(url.searchParams.get('pageSize') ?? '10');

  if (status !== null && !STATUSES.includes(status as TicketStatus)) {
    return json(
      { title: 'One or more validation errors occurred.', status: 400, errors: { status: [`The value '${status}' is not valid.`] } },
      400,
    );
  }
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    return json({ title: 'Invalid paging values.', status: 400 }, 400);
  }

  const filtered = TICKETS
    .filter((t) => status === null || t.status === status)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const result: PagedResult<Ticket> = {
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    page,
    pageSize,
  };
  return json(result);
}

// ---- fetch interception ----

const realFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const url = new URL(raw, window.location.origin);

  if (!url.pathname.startsWith('/api/')) {
    return realFetch(input, init);
  }

  countRequest();
  await wait(init?.signal);

  if (mockSettings.failRequests) {
    return json({ title: 'Internal Server Error', status: 500 }, 500);
  }
  if (url.pathname === '/api/users') return getUsers(url);
  if (url.pathname === '/api/tickets') return getTickets(url);
  return json({ title: 'Not Found', status: 404 }, 404);
};
