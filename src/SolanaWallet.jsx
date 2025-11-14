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
      const derivationPath = `m/44'/501'/${currentIndex}'/0'`;
      const seedBuffer = mnemonicToSeedSync(mnemonic);
      const derivedSeed = derivePath(derivationPath, seedBuffer.toString("hex")).key;
      const secretKey = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
      const keypair = Keypair.fromSecretKey(secretKey);
      const pub = keypair.publicKey.toBase58();
      setCurrentIndex((i) => i + 1);
      setPubkeys((prev) => [...prev, pub]);
    } catch (err) {
      console.error("Failed to derive SOL wallet:", err);
    }
  };

  return (
    <div style={{
      border: '4px solid #000000',
      padding: '1.5rem',
      backgroundColor: '#A8E6CF',
      boxShadow: '8px 8px 0px 0px #000000'
    }}>
      <h3 style={{ marginBottom: '1rem', color: '#000000' }}>Solana Wallets</h3>
      <button onClick={addSolWallet} style={{ 
        marginBottom: '1.5rem',
        backgroundColor: '#FFD93D'
      }}>Add SOL Wallet</button>
      <div style={{ marginTop: '1rem' }}>
        {pubkeys.length === 0 ? (
          <div style={{ 
            color: '#000000',
            fontWeight: '700',
            padding: '1rem',
            border: '4px solid #000000',
            backgroundColor: '#FFFFFF',
            boxShadow: '4px 4px 0px 0px #000000'
          }}>No Solana addresses yet</div>
        ) : (
          pubkeys.map((p, i) => (
            <div 
              key={i} 
              style={{ 
                fontFamily: "monospace", 
                marginTop: i > 0 ? '1rem' : 0,
                padding: '1rem',
                backgroundColor: '#FFFFFF',
                border: '4px solid #000000',
                boxShadow: '4px 4px 0px 0px #000000',
                wordBreak: 'break-all',
                fontSize: '0.95rem',
                fontWeight: '700',
                textAlign: 'left'
              }}
            >
              {i + 1}. {p}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
