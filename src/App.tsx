import { useState, useSyncExternalStore } from 'react';
import {
  getRequestCount,
  mockSettings,
  resetRequestCount,
  subscribeToRequestCount,
} from './mockApi';
import { UserSearch } from './exercises/PartA_UserSearch';
import { TicketList } from './exercises/PartB_TicketList';
import { PartCRunner } from './exercises/PartC_Runner';

type Part = 'A' | 'B' | 'C';

const PARTS: { id: Part; label: string; file: string }[] = [
  { id: 'A', label: 'Part A', file: 'src/exercises/PartA_UserSearch.tsx' },
  { id: 'B', label: 'Part B', file: 'src/exercises/PartB_TicketList.tsx' },
  { id: 'C', label: 'Part C', file: 'src/exercises/PartC_ticketsClient.ts' },
];

function RequestCounter() {
  const count = useSyncExternalStore(subscribeToRequestCount, getRequestCount);
  return (
    <span className="counter">
      API requests: <strong>{count}</strong>{' '}
      <button onClick={resetRequestCount}>Reset</button>
    </span>
  );
}

export default function App() {
  const [part, setPart] = useState<Part>('A');
  const [fail, setFail] = useState(false);
  const [slow, setSlow] = useState(false);
  const current = PARTS.find((p) => p.id === part)!;

  return (
    <main>
      <header>
        <nav>
          {PARTS.map((p) => (
            <button
              key={p.id}
              className={p.id === part ? 'active' : ''}
              onClick={() => setPart(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>
        <div className="tools">
          <label>
            <input
              type="checkbox"
              checked={fail}
              onChange={(e) => {
                mockSettings.failRequests = e.target.checked;
                setFail(e.target.checked);
              }}
            />{' '}
            API returns 500
          </label>
          <label>
            <input
              type="checkbox"
              checked={slow}
              onChange={(e) => {
                mockSettings.slowNetwork = e.target.checked;
                setSlow(e.target.checked);
              }}
            />{' '}
            Slow network
          </label>
          <RequestCounter />
        </div>
      </header>

      <p className="file">
        Edit <code>{current.file}</code>
      </p>

      <div className="stage">
        {part === 'A' && <UserSearch />}
        {part === 'B' && <TicketList />}
        {part === 'C' && <PartCRunner />}
      </div>
    </main>
  );
}
