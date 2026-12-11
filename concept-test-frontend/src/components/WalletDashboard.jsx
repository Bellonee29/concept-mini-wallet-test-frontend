import { useCallback, useEffect, useState } from "react";
import { getWalletById, getTransactions } from "../api/wallets";
import FundForm from "./FundForm";
import DebitForm from "./DebitForm";
import TransactionList from "./TransactionList";

function formatNaira(value) {
  return `₦${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function WalletDashboard({ wallet, onWalletChange, onClose }) {
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(false);
  const [txError, setTxError] = useState(null);

  const refreshWallet = useCallback(async () => {
    const fresh = await getWalletById(wallet.id);
    onWalletChange(fresh);
  }, [wallet.id, onWalletChange]);

  const refreshTransactions = useCallback(async () => {
    setLoadingTx(true);
    setTxError(null);
    try {
      const page = await getTransactions(wallet.id);
      setTransactions(page.content);
    } catch (err) {
      setTxError(err.message || "Failed to load transactions");
    } finally {
      setLoadingTx(false);
    }
  }, [wallet.id]);

  useEffect(() => {
    refreshTransactions();
  }, [refreshTransactions]);

  async function handleChanged() {
    await Promise.all([refreshWallet(), refreshTransactions()]);
  }

  return (
    <div>
      <div className="card wallet-header">
        <div>
          <h2>
            {wallet.fullName} <span className="muted">@{wallet.username}</span>
          </h2>
          <p className="wallet-id">Wallet ID: {wallet.id}</p>
        </div>
        <div className="balance">{formatNaira(wallet.balance)}</div>
        <button type="button" onClick={onClose}>
          Switch wallet
        </button>
      </div>

      <div className="grid">
        <FundForm walletId={wallet.id} onFunded={handleChanged} />
        <DebitForm walletId={wallet.id} onDebited={handleChanged} />
      </div>

      <TransactionList transactions={transactions} loading={loadingTx} error={txError} />
    </div>
  );
}
