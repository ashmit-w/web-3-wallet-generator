// EthWallet.jsx
import { useState } from "react";
import { mnemonicToSeedSync } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Wallet } from "ethers";

export default function EthWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [addresses, setAddresses] = useState([]);

  const addEthWallet = () => {
    if (!mnemonic || mnemonic.trim() === "") {
      console.error("No mnemonic provided");
      return;
    }

    try {
      const derivationPath = `m/44'/60'/0'/${currentIndex}'`;
      
      // Convert mnemonic to seed buffer
      const seedBuffer = mnemonicToSeedSync(mnemonic);
      
      // Derive the key from the seed using the path
      const { key: derivedSeed } = derivePath(derivationPath, seedBuffer.toString("hex"));
      
      // Convert derived seed to private key (hex string)
      const privateKey = Buffer.from(derivedSeed).toString("hex");
      
      // Create Ethereum wallet from private key
      const wallet = new Wallet(privateKey);

      setCurrentIndex((i) => i + 1);
      setAddresses((prev) => [...prev, wallet.address]);
    } catch (err) {
      console.error("Failed to derive ETH wallet:", err);
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: '0.75rem' }}>Ethereum Wallets</h3>
      <button onClick={addEthWallet} style={{ marginBottom: '1rem' }}>Add ETH Wallet</button>

      <div style={{ marginTop: '1rem' }}>
        {addresses.length === 0 ? (
          <div style={{ color: 'rgba(255, 255, 255, 0.5)' }}>No ETH addresses yet</div>
        ) : (
          addresses.map((addr, i) => (
            <div 
              key={i} 
              style={{ 
                fontFamily: "monospace", 
                marginTop: i > 0 ? '0.5rem' : 0,
                padding: '0.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '6px',
                wordBreak: 'break-all',
                fontSize: '0.9rem'
              }}
            >
              {i + 1}. {addr}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
