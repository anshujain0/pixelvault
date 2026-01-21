import { useState, useEffect, useRef } from 'react';
import { BrowserProvider } from 'ethers';
import { checkAndSwitchNetwork, getCurrentNetwork, SEPOLIA_CHAIN_ID } from '../utils/network';

export default function WalletConnect({ onWalletConnected, onWalletDisconnected }) {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentNetwork, setCurrentNetwork] = useState(null);
  const [isWrongNetwork, setIsWrongNetwork] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    checkIfWalletConnected();
    
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Monitor network changes
  useEffect(() => {
    if (account) {
      checkNetwork();
    }
  }, [account]);

  const checkNetwork = async () => {
    const network = await getCurrentNetwork();
    setCurrentNetwork(network);
    setIsWrongNetwork(network !== SEPOLIA_CHAIN_ID);
    console.log('Current Network:', network, 'Is Wrong:', network !== SEPOLIA_CHAIN_ID);
  };

  const handleChainChanged = () => {
    window.location.reload();
  };

  const handleAccountsChanged = async (accounts) => {
    if (accounts.length === 0) {
      setAccount(null);
      setIsWrongNetwork(false);
      onWalletDisconnected();
    } else {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);
      
      await checkNetwork();
      
      onWalletConnected(provider, signer, address);
    }
  };

  const checkIfWalletConnected = async () => {
    try {
      if (!window.ethereum) return;

      const hasDisconnected = sessionStorage.getItem('walletDisconnected');
      if (hasDisconnected === 'true') return;

      const accounts = await window.ethereum.request({ method: 'eth_accounts' });

      if (accounts.length > 0) {
        const provider = new BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        
        await checkNetwork();
        
        onWalletConnected(provider, signer, address);
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error);
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert('MetaMask is not installed. Please install MetaMask to use this app.');
        return;
      }

      setIsConnecting(true);
      sessionStorage.removeItem('walletDisconnected');

      const provider = new BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setAccount(address);
      
      await checkNetwork();
      
      onWalletConnected(provider, signer, address);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  const switchToSepolia = async () => {
    try {
      await checkAndSwitchNetwork();
      setIsWrongNetwork(false);
      // Don't reload, just recheck network
      setTimeout(checkNetwork, 1000);
    } catch (error) {
      console.error('Switch error:', error);
      alert('Failed to switch network. Please switch to Sepolia manually in MetaMask.');
    }
  };

  const disconnectWallet = () => {
    sessionStorage.setItem('walletDisconnected', 'true');
    setAccount(null);
    setShowDropdown(false);
    setIsWrongNetwork(false);
    onWalletDisconnected();
  };

  const formatAddress = (addr) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  const getNetworkName = (chainId) => {
    const networks = {
      1: 'Ethereum Mainnet',
      11155111: 'Sepolia Testnet',
      5: 'Goerli',
      137: 'Polygon',
      80001: 'Mumbai',
      56: 'BSC Mainnet',
      97: 'BSC Testnet'
    };
    return networks[chainId] || `Chain ID: ${chainId}`;
  };

  return (
    <div className="flex flex-col items-end gap-3">
      <div className="relative" ref={dropdownRef}>
        {!account ? (
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-xs md:text-sm"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        ) : (
          <>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-white/10 backdrop-blur-md px-4 md:px-6 py-2.5 md:py-3 rounded-full border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-300"
            >
              <p className="text-white font-semibold font-mono text-xs md:text-sm tracking-wide">
                {formatAddress(account)}
              </p>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl overflow-hidden z-50">
                <button
                  onClick={disconnectWallet}
                  className="w-full px-4 py-3 text-left text-white hover:bg-red-500/20 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="text-red-400">🔌</span>
                  <span className="font-semibold">Disconnect</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Network Warning - Always check this renders */}
      {account && isWrongNetwork && currentNetwork && (
        <div className="bg-yellow-500/20 backdrop-blur-md border-2 border-yellow-500 rounded-xl px-4 py-3 flex items-center gap-3 max-w-xs animate-pulse">
          <span className="text-yellow-400 text-2xl">⚠️</span>
          <div className="flex-1 min-w-0">
            <p className="text-yellow-300 text-xs font-bold uppercase">Wrong Network!</p>
            <p className="text-yellow-200 text-xs truncate">{getNetworkName(currentNetwork)}</p>
          </div>
          <button
            onClick={switchToSepolia}
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap"
          >
            Switch
          </button>
        </div>
      )}
    </div>
  );
}