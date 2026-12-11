import { useState } from "react";
import { fundWallet } from "../api/wallets";
import { ApiError } from "../api/client";

export default function FundForm({ walletId, onFunded }) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  // Kept across a failed attempt so a manual retry replays the same request instead
  // of moving money twice; a fresh key is only minted after a successful submit.
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await fundWallet(
        walletId,
        { amount: Number(amount), description: description || undefined },
        idempotencyKey
      );
      setAmount("");
      setDescription("");
      setIdempotencyKey(crypto.randomUUID());
      await onFunded();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Fund wallet</h3>
      <label>
        Amount (NGN)
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </label>
      <label>
        Description (optional)
        <input value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={submitting || !amount}>
        {submitting ? "Funding..." : error ? "Retry fund" : "Fund"}
      </button>
    </form>
  );
}
