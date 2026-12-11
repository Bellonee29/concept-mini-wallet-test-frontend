import { useCallback, useState } from "react";
import CreateWalletForm from "./components/CreateWalletForm";
import OpenWalletForm from "./components/OpenWalletForm";
import WalletDashboard from "./components/WalletDashboard";
import "./App.css";

export default function App() {
  const [wallet, setWallet] = useState(null);

  const handleWalletReady = useCallback((w) => setWallet(w), []);

  return (
    <div className="page">
      <h1>Mini Wallet</h1>

      {!wallet ? (
        <div className="grid">
          <CreateWalletForm onCreated={handleWalletReady} />
          <OpenWalletForm onOpened={handleWalletReady} />
        </div>
      ) : (
        <WalletDashboard
          wallet={wallet}
          onWalletChange={setWallet}
          onClose={() => setWallet(null)}
        />
      )}
    </div>
  );
}
