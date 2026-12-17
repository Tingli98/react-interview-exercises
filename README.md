# React interview exercises

A small React and TypeScript project with three exercises. The back end is simulated in the browser, so nothing else needs to run.

## Running it

In an online editor (StackBlitz, CodeSandbox, GitHub Codespaces) the project installs and starts by itself. On your own machine:

```
npm install
npm run dev
```

Type errors show in the editor as you type. To list them all, run `npm run typecheck`.

## The exercises

Your interviewer will tell you what to do in each part.

| Part | File |
| --- | --- |
| A | `src/exercises/PartA_UserSearch.tsx` |
| B | `src/exercises/PartB_TicketList.tsx` |
| C | `src/exercises/PartC_ticketsClient.ts` |

Use the buttons at the top of the page to switch between parts. The header also shows how many API requests the page has sent, and lets you make the API fail or respond slowly.

## The API

```
GET /api/users?q=ann
  -> [{ id, name }]

GET /api/tickets?status=Open&page=1&pageSize=10     (status is optional)
  -> { items: [{ id, title, status, createdAt }], total, page, pageSize }
```

`status` is one of `Open`, `InProgress`, `Closed`.
