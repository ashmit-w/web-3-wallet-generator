import { useState } from 'react'
import { generateMnemonic }from 'bip39'
import './App.css'
import EthWallet from './EthWallet'
import SolanaWallet from './SolanaWallet'
import Balance from './Balance'

function App() {
  const [activeView, setActiveView] = useState('wallet')
  const [mnemonic, setMnemonic] = useState("")
  const [hasGenerated, setHasGenerated] = useState(true)

  const WalletGenerator = () => (
    <>
      <button onClick={() => {
        if (hasGenerated){
          setHasGenerated(false)
          const mn = generateMnemonic();
          setMnemonic(mn);
        }
      }}>Generate Seed Phrase</button>

      {mnemonic && (
        <div style={{ 
          marginTop: '1.5rem', 
          marginBottom: '1.5rem',
          padding: '1rem',
          wordBreak: 'break-word',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          fontFamily: 'monospace',
          fontSize: '0.9rem',
          lineHeight: '1.6'
        }}>
          {mnemonic}
        </div>
      )}
      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <EthWallet mnemonic={mnemonic}></EthWallet>
        <SolanaWallet mnemonic={mnemonic}></SolanaWallet>
      </div>
    </>
  )

  return (
    <> 
      <div style={{ 
        marginBottom: '1.5rem', 
        display: 'flex', 
        gap: '0.75rem', 
        justifyContent: 'center',
        width: '100%',
        position: 'sticky',
        top: 0,
        padding: '0.75rem 0',
        zIndex: 10,
        backgroundColor: 'var(--bg-color, #242424)',
        backdropFilter: 'blur(8px)'
      }}>
        <button 
          onClick={() => setActiveView('wallet')}
          style={{ 
            backgroundColor: activeView === 'wallet' ? '#646cff' : undefined,
            color: activeView === 'wallet' ? 'white' : undefined
          }}
        >
          Wallet Generator
        </button>
        <button 
          onClick={() => setActiveView('balance')}
          style={{ 
            backgroundColor: activeView === 'balance' ? '#646cff' : undefined,
            color: activeView === 'balance' ? 'white' : undefined
          }}
        >
          Check Balance
        </button>
      </div>

      {activeView === 'wallet' ? <WalletGenerator /> : <Balance />}
    </> 
  )
}

export default App
