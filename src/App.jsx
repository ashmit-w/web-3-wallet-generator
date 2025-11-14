import { useState } from 'react'
import { generateMnemonic, validateMnemonic } from 'bip39'
import './App.css'
import EthWallet from './EthWallet'
import SolanaWallet from './SolanaWallet'
import Balance from './Balance'

function App() {
  const [activeView, setActiveView] = useState('wallet')
  const [mnemonic, setMnemonic] = useState("")
  const [hasGenerated, setHasGenerated] = useState(true)
  const [customMnemonic, setCustomMnemonic] = useState("")
  const [mnemonicError, setMnemonicError] = useState("")

  const handleSetCustomMnemonic = () => {
    const trimmedMnemonic = customMnemonic.trim()
    if (!trimmedMnemonic) {
      setMnemonicError("Please enter a seed phrase")
      return
    }
    if (validateMnemonic(trimmedMnemonic)) {
      setMnemonic(trimmedMnemonic)
      setMnemonicError("")
      setHasGenerated(false)
    } else {
      setMnemonicError("Invalid seed phrase. Please check and try again.")
    }
  }

  const WalletGenerator = () => (
    <>
      <div style={{ 
        marginBottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <button onClick={() => {
          if (hasGenerated){
            setHasGenerated(false)
            const mn = generateMnemonic();
            setMnemonic(mn);
            setCustomMnemonic("")
            setMnemonicError("")
          }
        }} style={{
          backgroundColor: '#4ECDC4',
        }}>Generate Seed Phrase</button>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          <div style={{ 
            display: 'flex', 
            gap: '0.75rem', 
            flexWrap: 'wrap',
            alignItems: 'flex-start'
          }}>
            <input
              type="text"
              value={customMnemonic}
              onChange={(e) => {
                setCustomMnemonic(e.target.value)
                setMnemonicError("")
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSetCustomMnemonic()
                }
              }}
              placeholder="Or enter your own seed phrase"
              style={{ 
                flex: '1 1 300px',
                minWidth: '250px'
              }}
            />
            <button 
              onClick={handleSetCustomMnemonic}
              style={{ 
                backgroundColor: '#FFD93D',
                whiteSpace: 'nowrap'
              }}
            >
              Use Seed Phrase
            </button>
          </div>
          {mnemonicError && (
            <div style={{
              padding: '0.75rem',
              backgroundColor: '#FF6B6B',
              border: '4px solid #000000',
              boxShadow: '4px 4px 0px 0px #000000',
              color: '#000000',
              fontWeight: '700',
              fontSize: '0.9rem'
            }}>
              {mnemonicError}
            </div>
          )}
        </div>
      </div>

      {mnemonic && (
        <div style={{ 
          marginTop: '1.5rem', 
          marginBottom: '2rem',
          padding: '1.5rem',
          wordBreak: 'break-word',
          backgroundColor: '#FFFFFF',
          border: '4px solid #000000',
          boxShadow: '8px 8px 0px 0px #000000',
          fontFamily: 'monospace',
          fontSize: '1rem',
          lineHeight: '1.8',
          fontWeight: '700',
          textAlign: 'left'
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
        marginBottom: '2rem', 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center',
        width: '100%',
        position: 'sticky',
        top: '1rem',
        padding: '1rem 0',
        zIndex: 10,
        backgroundColor: 'var(--bg-color)',
        border: '4px solid #000000',
        boxShadow: '8px 8px 0px 0px #000000'
      }}>
        <button 
          onClick={() => setActiveView('wallet')}
          style={{ 
            backgroundColor: activeView === 'wallet' ? '#FF6B6B' : '#FFFFFF',
            color: '#000000'
          }}
        >
          Wallet Generator
        </button>
        <button 
          onClick={() => setActiveView('balance')}
          style={{ 
            backgroundColor: activeView === 'balance' ? '#FF6B6B' : '#FFFFFF',
            color: '#000000'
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
