# Mini Wallet — Frontend

A small React (Vite) app for the Mini Wallet API: create a wallet, open an existing one by
username, fund and debit it, and view its transaction history. Fund/debit requests send an
`Idempotency-Key` header and reuse the same key on retry so a double submission can't move
money twice; submit buttons are disabled while a request is in flight.

## Prerequisites

- Node.js 18+ (tested with Node 24)
- The [backend API](../mini-wallet) running and reachable (defaults to `http://localhost:8080`)

## Environment variables

Copy `.env.example` to `.env`:

```
VITE_API_URL=http://localhost:8080
```

`VITE_API_URL` is the base URL the app calls for all API requests. Point it at wherever the
backend is actually running (e.g. a deployed URL) — if unset, it falls back to
`http://localhost:8080`.

## Install & run

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. The backend must already be running and reachable at
`VITE_API_URL` for any of the flows to work.

## Build

```bash
npm run build
```

Output goes to `dist/`. Preview the production build locally with `npm run preview`.

## Linting

```bash
npm run lint
```

## Testing

There's no automated test suite for the frontend yet (the backend's business-rule tests —
insufficient funds, idempotent replay, concurrent debits — live in the
[backend repo](../mini-wallet)). To verify manually with both servers running:

1. Create a wallet (username, full name) and confirm the balance (₦0.00) and wallet ID are
   shown.
2. Reload the page, use "Open an existing wallet" with that username, and confirm the same
   wallet loads.
3. Fund the wallet with an amount and optional description; confirm the balance updates and
   the transaction appears at the top of the history.
4. Debit the wallet with an amount, merchant, and 4-digit card number; confirm the balance
   decreases and the transaction appears above the fund transaction (newest first).
5. Attempt a debit larger than the current balance; confirm the API error (insufficient
   funds) is shown clearly and the balance is unchanged.
6. Double-click a submit button (or submit, then immediately submit again before the
   request resolves); confirm only one transaction is recorded.

If you'd like a real test suite added (e.g. Vitest + React Testing Library for the forms,
mocking the API client), that's a reasonable next step — just ask.
