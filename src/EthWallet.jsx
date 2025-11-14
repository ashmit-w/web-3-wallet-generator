import { useState } from "react";
import { mnemonicToSeedSync } from "bip39";
import { HDNodeWallet, Wallet } from "ethers";

export default function EthWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [addresses, setAddresses] = useState([]);

  const addEthWallet = () => {
    if (!mnemonic || mnemonic.trim() === "") {
      console.error("No mnemonic provided");
      return;
    }
    try {
      const derivationPath = `m/44'/60'/0'/0/${currentIndex}`;
      const seedBuffer = mnemonicToSeedSync(mnemonic);
      const hdNode = HDNodeWallet.fromSeed(seedBuffer);
      const child = hdNode.derivePath(derivationPath);
      const wallet = new Wallet(child.privateKey);
      setCurrentIndex((i) => i + 1);
      setAddresses((prev) => [...prev, wallet.address]);
    } catch (err) {
      console.error("Failed to derive ETH wallet:", err);
    }
  };
  return (
    <div style={{
      border: '4px solid #000000',
      padding: '1.5rem',
      backgroundColor: '#95E1D3',
      boxShadow: '8px 8px 0px 0px #000000'
    }}>
      <h3 style={{ marginBottom: '1rem', color: '#000000' }}>Ethereum Wallets</h3>
      <button onClick={addEthWallet} style={{ 
        marginBottom: '1.5rem',
        backgroundColor: '#FFD93D'
      }}>Add ETH Wallet</button>

      <div style={{ marginTop: '1rem' }}>
        {addresses.length === 0 ? (
          <div style={{ 
            color: '#000000',
            fontWeight: '700',
            padding: '1rem',
            border: '4px solid #000000',
            backgroundColor: '#FFFFFF',
            boxShadow: '4px 4px 0px 0px #000000'
          }}>No ETH addresses yet</div>
        ) : (
          addresses.map((addr, i) => (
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
              {i + 1}. {addr}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
