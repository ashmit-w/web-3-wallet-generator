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
      <h2 style={{ marginBottom: '2rem', color: '#000000' }}>Check Balance</h2>
      
      <div style={{ 
        marginBottom: '2rem',
        border: '4px solid #000000',
        padding: '1.5rem',
        backgroundColor: '#95E1D3',
        boxShadow: '8px 8px 0px 0px #000000'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#000000' }}>Ethereum Balance</h3>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input
            value={ethAddress}
            onChange={(e) => setEthAddress(e.target.value)}
            placeholder="Enter Ethereum address"
            style={{ flex: '1 1 200px', minWidth: '200px' }}
          />
          <button onClick={checkEthBalance} style={{ backgroundColor: '#FF6B6B' }}>Check</button>
        </div>
        {ethBalance && (
          <div style={{ 
            padding: '1rem',
            backgroundColor: '#FFFFFF',
            border: '4px solid #000000',
            boxShadow: '4px 4px 0px 0px #000000',
            fontFamily: 'monospace',
            fontWeight: '700',
            fontSize: '1.1rem'
          }}>
            Balance: {ethBalance} ETH
          </div>
        )}
      </div>

      <div style={{
        border: '4px solid #000000',
        padding: '1.5rem',
        backgroundColor: '#A8E6CF',
        boxShadow: '8px 8px 0px 0px #000000'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#000000' }}>Solana Balance</h3>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input
            value={solAddress}
            onChange={(e) => setSolAddress(e.target.value)}
            placeholder="Enter Solana address"
            style={{ flex: '1 1 200px', minWidth: '200px' }}
          />
          <button onClick={checkSolBalance} style={{ backgroundColor: '#FF6B6B' }}>Check</button>
        </div>
        {solBalance && (
          <div style={{ 
            padding: '1rem',
            backgroundColor: '#FFFFFF',
            border: '4px solid #000000',
            boxShadow: '4px 4px 0px 0px #000000',
            fontFamily: 'monospace',
            fontWeight: '700',
            fontSize: '1.1rem'
          }}>
            Balance: {solBalance} SOL
          </div>
        )}
      </div>
    </div>
  );
}
