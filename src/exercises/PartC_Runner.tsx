// Runs the functions in PartC_ticketsClient.ts and prints what they return.
// You do not need to change this file.

import { useState } from 'react';
import { getTickets, groupByStatus, sortByDate } from './PartC_ticketsClient';

function show(value: unknown) {
  if (value === undefined) return 'undefined';
  const text = JSON.stringify(value, null, 2);
  return text.length > 700 ? text.slice(0, 700) + '\n...' : text;
}

async function attempt(run: () => unknown) {
  try {
    return show(await run());
  } catch (e) {
    return 'THREW: ' + (e instanceof Error ? e.message : String(e));
  }
}

export function PartCRunner() {
  const [output, setOutput] = useState<[string, string][]>([]);
  const [running, setRunning] = useState(false);

  async function runAll() {
    setRunning(true);
    const results: [string, string][] = [];

    results.push(['getTickets()', await attempt(() => getTickets())]);

    let open: unknown;
    results.push([
      "getTickets('Open')",
      await attempt(async () => {
        open = await getTickets('Open');
        return open;
      }),
    ]);

    const list = Array.isArray(open) ? open : [];
    results.push(['groupByStatus(open tickets)', await attempt(() => groupByStatus(list))]);
    results.push(['sortByDate(open tickets)', await attempt(() => sortByDate(list))]);

    setOutput(results);
    setRunning(false);
  }

  return (
    <section>
      <button onClick={runAll} disabled={running}>
        {running ? 'Running...' : 'Run the client functions'}
      </button>
      {output.map(([label, text]) => (
        <div key={label}>
          <p>
            <code>{label}</code>
          </p>
          <pre>{text}</pre>
        </div>
      ))}
    </section>
  );
}
