export type TicketStatus = 'Open' | 'InProgress' | 'Closed';

export interface Ticket {
  id: number;
  title: string;
  status: TicketStatus;
  createdAt: string;
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
