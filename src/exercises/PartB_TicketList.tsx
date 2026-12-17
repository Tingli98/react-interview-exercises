import { useEffect, useState } from 'react';

type TicketStatus = 'Open' | 'InProgress' | 'Closed';

interface Ticket {
  id: number;
  title: string;
  status: TicketStatus;
  createdAt: string;
}

interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

const PAGE_SIZE = 10;

// GET /api/tickets?status=Open&page=1&pageSize=10
// status is optional. Returns PagedResult<Ticket>.

export function TicketList() {
  const [status, setStatus] = useState<TicketStatus | 'All'>('All');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<PagedResult<Ticket> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // TODO 1: Load tickets from the API whenever the filter or the page changes.
  //         Keep loading and error up to date.

  return (
    <section>
      <label>
        Status{' '}
        {/* TODO 3a: Make this dropdown control the status filter. */}
        <select>
          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="InProgress">In progress</option>
          <option value="Closed">Closed</option>
        </select>
      </label>

      {/* TODO 2: Show a loading message, an error message, an empty message,
                  or the list of tickets (title, status, created date). */}

      {/* TODO 3b: Make these buttons change the page.
                   They should not let the user go out of range. */}
      <button>Previous</button>
      <span> Page {page} </span>
      <button>Next</button>
    </section>
  );
}
