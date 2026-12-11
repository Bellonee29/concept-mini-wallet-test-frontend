import { useState } from "react";
import { debitWallet } from "../api/wallets";
import { ApiError } from "../api/client";

export default function DebitForm({ walletId, onDebited }) {
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [cardLast4, setCardLast4] = useState("");
  const [description, setDescription] = useState("");
  // Kept across a failed attempt so a manual retry replays the same request instead
  // of debiting twice; a fresh key is only minted after a successful submit.
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await debitWallet(
        walletId,
        { amount: Number(amount), merchant, cardLast4, description: description || undefined },
        idempotencyKey
      );
      setAmount("");
      setMerchant("");
      setCardLast4("");
      setDescription("");
      setIdempotencyKey(crypto.randomUUID());
      await onDebited();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  const canSubmit = amount && merchant && /^\d{4}$/.test(cardLast4);

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Debit wallet</h3>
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
        Merchant
        <input value={merchant} onChange={(e) => setMerchant(e.target.value)} required />
      </label>
      <label>
        Card last 4 digits
        <input
          value={cardLast4}
          onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
          inputMode="numeric"
          maxLength={4}
          required
        />
      </label>
      <label>
        Description (optional)
        <input value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={submitting || !canSubmit}>
        {submitting ? "Debiting..." : error ? "Retry debit" : "Debit"}
      </button>
    </form>
  );
}
