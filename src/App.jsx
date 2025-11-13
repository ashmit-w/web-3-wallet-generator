import { useState } from 'react'
import { generateMnemonic }from 'bip39'
import './App.css'
import EthWallet from './EthWallet'
import SolanaWallet from './SolanaWallet'
import Balance from './Balance'

function App() {
  const [activeView, setActiveView] = useState('wallet') // 'wallet' or 'balance'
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
        <div style={{ marginTop: '20px', wordBreak: 'break-word' }}>
          {mnemonic}
        </div>
      )}
      <EthWallet mnemonic={mnemonic}></EthWallet>
      <SolanaWallet mnemonic={mnemonic}></SolanaWallet>
    </>
  )

  return (
    <> 
      <div style={{ 
        marginBottom: '20px', 
        display: 'flex', 
        gap: '10px', 
        justifyContent: 'center',
        width: '100%',
        position: 'sticky',
        top: 0,
        padding: '10px 0',
        zIndex: 10
      }}>
        <button 
          onClick={() => setActiveView('wallet')}
        >
          Wallet Generator
        </button>
        <button 
          onClick={() => setActiveView('balance')}
        >
          Check Balance
        </button>
      </div>

      {activeView === 'wallet' ? <WalletGenerator /> : <Balance />}
    </> 
  )
}

export default App
