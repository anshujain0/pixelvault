import { useState, useEffect, useRef } from 'react';
import { BrowserProvider } from 'ethers';

export default function WalletConnect({ onWalletConnected, onWalletDisconnected }) {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    checkIfWalletConnected();
    
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', () => window.location.reload());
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
      }
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleAccountsChanged = async (accounts) => {
    if (accounts.length === 0) {
      setAccount(null);
      onWalletDisconnected();
    } else {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);
      onWalletConnected(provider, signer, address);
    }
  };

  const checkIfWalletConnected = async () => {
    try {
      if (!window.ethereum) return;

      // Check if user has explicitly disconnected in this session
      const hasDisconnected = sessionStorage.getItem('walletDisconnected');
      if (hasDisconnected === 'true') return;

      const accounts = await window.ethereum.request({ method: 'eth_accounts' });

      if (accounts.length > 0) {
        const provider = new BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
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

      // Clear disconnect flag when user explicitly connects
      sessionStorage.removeItem('walletDisconnected');

      const provider = new BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setAccount(address);
      onWalletConnected(provider, signer, address);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    // Set flag to prevent auto-reconnect in this session
    sessionStorage.setItem('walletDisconnected', 'true');
    
    setAccount(null);
    setShowDropdown(false);
    onWalletDisconnected();
  };

  const formatAddress = (addr) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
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
  );
}