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
      <h3>Ethereum Wallets</h3>
      <button onClick={addEthWallet}>Add ETH Wallet</button>

      <div style={{ marginTop: 12 }}>
        {addresses.length === 0 ? (
          <div>No ETH addresses yet</div>
        ) : (
          addresses.map((addr, i) => (
            <div key={i} style={{ fontFamily: "monospace", marginTop: 6 }}>
              {i + 1}. {addr}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
