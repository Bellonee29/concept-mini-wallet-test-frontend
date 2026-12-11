function formatNaira(value) {
  return `₦${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function TransactionList({ transactions, loading, error }) {
  return (
    <div className="card">
      <h3>Transaction history</h3>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && transactions.length === 0 && <p>No transactions yet.</p>}
      <ul className="tx-list">
        {transactions.map((tx) => (
          <li key={tx.id} className={`tx tx-${tx.type.toLowerCase()}`}>
            <div className="tx-row">
              <span className="tx-type">{tx.type}</span>
              <span className="tx-amount">
                {tx.type === "DEBIT" || tx.type === "TRANSFER_OUT" ? "-" : "+"}
                {formatNaira(tx.amount)}
              </span>
            </div>
            <div className="tx-row tx-meta">
              <span>Balance after: {formatNaira(tx.balanceAfter)}</span>
              <span>{new Date(tx.createdAt).toLocaleString()}</span>
            </div>
            {(tx.merchant || tx.cardLast4) && (
              <div className="tx-row tx-meta">
                <span>
                  {tx.merchant}
                  {tx.cardLast4 ? ` •••• ${tx.cardLast4}` : ""}
                </span>
              </div>
            )}
            {tx.description && <div className="tx-row tx-meta">{tx.description}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
