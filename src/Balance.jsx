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
      <h2>Check Balance</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Ethereum Balance</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <input
            value={ethAddress}
            onChange={(e) => setEthAddress(e.target.value)}
            placeholder="Enter Ethereum address"
            style={{ flex: 1, padding: '8px' }}
          />
          <button onClick={checkEthBalance}>Check</button>
        </div>
        {ethBalance && <div>Balance: {ethBalance} ETH</div>}
      </div>

      <div>
        <h3>Solana Balance</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <input
            value={solAddress}
            onChange={(e) => setSolAddress(e.target.value)}
            placeholder="Enter Solana address"
            style={{ flex: 1, padding: '8px' }}
          />
          <button onClick={checkSolBalance}>Check</button>
        </div>
        {solBalance && <div>Balance: {solBalance} SOL</div>}
      </div>
    </div>
  );
}
