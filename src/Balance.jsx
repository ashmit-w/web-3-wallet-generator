import { useState } from 'react';
import { formatEther } from 'ethers';

const ETH_API = 'https://eth-mainnet.g.alchemy.com/v2/yMSqhzYGvyj2uBogvS3iO';
const SOL_API = 'https://solana-mainnet.g.alchemy.com/v2/yMSqhzYGvyj2uBogvS3iO';

export default function Balance() {
  const [ethAddress, setEthAddress] = useState('');
  const [ethBalance, setEthBalance] = useState('');
  const [solAddress, setSolAddress] = useState('');
  const [solBalance, setSolBalance] = useState('');

  const checkEthBalance = async () => {
    if (!ethAddress) return;
    try {
      const response = await fetch(ETH_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'eth_getBalance',
          params: [ethAddress, 'latest'],
          id: 1
        })
      });
      const data = await response.json();
      const balanceWei = BigInt(data.result);
      setEthBalance(formatEther(balanceWei.toString()));
    } catch (error) {
      console.error('Error fetching ETH balance:', error);
    }
  };

  const checkSolBalance = async () => {
    if (!solAddress) return;
    try {
      const response = await fetch(SOL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'getBalance',
          params: [solAddress],
          id: 1
        })
      });
      const data = await response.json();
      const balanceLamports = BigInt(data.result.value);
      setSolBalance((Number(balanceLamports) / 1e9).toFixed(9));
    } catch (error) {
      console.error('Error fetching SOL balance:', error);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Check Balance</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '0.75rem' }}>Ethereum Balance</h3>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <input
            value={ethAddress}
            onChange={(e) => setEthAddress(e.target.value)}
            placeholder="Enter Ethereum address"
            style={{ flex: '1 1 200px', minWidth: '200px' }}
          />
          <button onClick={checkEthBalance}>Check</button>
        </div>
        {ethBalance && (
          <div style={{ 
            padding: '0.75rem',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '8px',
            fontFamily: 'monospace'
          }}>
            Balance: {ethBalance} ETH
          </div>
        )}
      </div>

      <div>
        <h3 style={{ marginBottom: '0.75rem' }}>Solana Balance</h3>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <input
            value={solAddress}
            onChange={(e) => setSolAddress(e.target.value)}
            placeholder="Enter Solana address"
            style={{ flex: '1 1 200px', minWidth: '200px' }}
          />
          <button onClick={checkSolBalance}>Check</button>
        </div>
        {solBalance && (
          <div style={{ 
            padding: '0.75rem',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '8px',
            fontFamily: 'monospace'
          }}>
            Balance: {solBalance} SOL
          </div>
        )}
      </div>
    </div>
  );
}
