// SolanaWallet.jsx
import { useState } from "react";
import { mnemonicToSeedSync } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";

export default function SolanaWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pubkeys, setPubkeys] = useState([]);

  const addSolWallet = () => {
    if (!mnemonic || mnemonic.trim() === "") {
      console.error("No mnemonic provided");
      return;
    }

    try {
      const path = `m/44'/501'/0'/${currentIndex}'`;

      const seedBuffer = mnemonicToSeedSync(mnemonic);
      const derived = derivePath(path, seedBuffer.toString("hex")).key;

      const kp = nacl.sign.keyPair.fromSeed(derived);
      const keypair = Keypair.fromSecretKey(kp.secretKey);
      const pub = keypair.publicKey.toBase58();

      setCurrentIndex((i) => i + 1);
      setPubkeys((prev) => [...prev, pub]);
    } catch (err) {
      console.error("Failed to derive SOL wallet:", err);
    }
  };

  return (
    <div>
      <h3>Solana Wallets</h3>
      <button onClick={addSolWallet}>Add SOL Wallet</button>

      <div style={{ marginTop: 12 }}>
        {pubkeys.length === 0 ? (
          <div>No Solana addresses yet</div>
        ) : (
          pubkeys.map((p, i) => (
            <div key={i} style={{ fontFamily: "monospace", marginTop: 6 }}>
              {i + 1}. {p}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
