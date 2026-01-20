import { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import ImageUpload from './components/ImageUpload';
import ImageGallery from './components/ImageGallery';
import Footer from './components/Footer';
import { Analytics } from "@vercel/analytics/react"; //For Vercel Analytics

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [refreshGallery, setRefreshGallery] = useState(0);

  const handleWalletConnected = (prov, sign, addr) => {
    setProvider(prov);
    setSigner(sign);
    setAccount(addr);
    
    // Smooth scroll to upload section after connecting
    setTimeout(() => {
      document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  };

  const handleWalletDisconnected = () => {
    setProvider(null);
    setSigner(null);
    setAccount(null);
    setRefreshGallery(0);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center relative shadow-lg shadow-purple-500/50">
                <div className="w-7 h-7 md:w-8 md:h-8 border-[3px] border-white rounded-lg transform rotate-45"></div>
              </div>
              <span className="text-xl md:text-2xl lg:text-3xl font-black tracking-[0.2em] text-white">
                PIXEL VAULT
              </span>
            </div>
            
            {/* Wallet Connect */}
            <WalletConnect 
              onWalletConnected={handleWalletConnected}
              onWalletDisconnected={handleWalletDisconnected}
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-12 md:mb-20 max-w-4xl mx-auto">
          <h1 className="text-lg md:text-xl lg:text-2xl font-normal tracking-[0.3em] mb-4 text-purple-300 uppercase">
            Welcome To
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-[0.1em] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent uppercase mb-6 md:mb-8 leading-tight">
            PIXEL VAULT
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto font-light mb-8">
            Where your memories live forever on the blockchain — safe, private, and truly yours. Your personal gallery, reimagined with decentralized security and complete ownership.
          </p>
          
          {!account && (
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-purple-400 hover:text-purple-300 transition-colors text-sm uppercase tracking-wider flex items-center gap-2 mx-auto"
            >
              Learn How It Works
              <span className="animate-bounce">↓</span>
            </button>
          )}
        </div>

        {/* Main Content Area */}
        {account ? (
          <div className="space-y-12 md:space-y-16">
            {/* Connected Account Display */}
            <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="text-center">
                <p className="text-purple-300 text-sm uppercase tracking-[0.2em] mb-2 font-semibold">
                  Connected Account
                </p>
                <p className="font-mono text-white bg-black/30 px-4 py-3 rounded-lg border border-purple-500/50 text-xs md:text-sm break-all">
                  {account}
                </p>
              </div>
            </div>

            {/* Upload Section */}
            <div className="max-w-2xl mx-auto">
              <ImageUpload 
                signer={signer} 
                onUploadSuccess={() => setRefreshGallery(prev => prev + 1)}
              />
            </div>

            {/* Gallery Section */}
            <ImageGallery 
              provider={provider}
              account={account}
              refresh={refreshGallery}
            />
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-12 border border-white/10 text-center">
            <p className="text-xl md:text-2xl text-white font-light mb-4">
              Connect your wallet to start uploading
            </p>
            <p className="text-sm text-gray-400">
              Your blockchain journey begins here
            </p>
          </div>
        )}

        {/* How It Works Section */}
        <section className="mt-20 md:mt-32" id="how-it-works">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-[0.2em] text-center mb-12 md:mb-16 text-white uppercase">
            How It Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[
              {
                num: "1",
                title: "Connect Your Wallet",
                desc: "Click 'Connect Wallet' to link your MetaMask. Your wallet becomes your secure login—no passwords needed."
              },
              {
                num: "2",
                title: "Choose an Image",
                desc: "Select any photo from your device. We support JPG, PNG, and other common image formats up to 10MB."
              },
              {
                num: "3",
                title: "Upload to IPFS",
                desc: "Your image is encrypted and stored on IPFS—a decentralized network. You get a unique content ID (CID)."
              },
              {
                num: "4",
                title: "Save to Blockchain",
                desc: "The CID and metadata are recorded on Ethereum blockchain, creating an immutable proof of ownership."
              },
              {
                num: "5",
                title: "View Your Gallery",
                desc: "Your images appear instantly in your personal gallery. Only you can access your photos—complete privacy guaranteed."
              },
              {
                num: "6",
                title: "Download Anytime",
                desc: "Retrieve your images from IPFS whenever you want. Your data is yours forever, with no platform lock-in."
              }
            ].map((step) => (
              <div 
                key={step.num}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 group"
              >
                <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
                  {step.num}.
                </div>
                <h4 className="text-lg md:text-xl font-bold text-purple-400 mb-3 uppercase tracking-wide">
                  {step.title}
                </h4>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="mt-20 md:mt-32 mb-16" id="contact">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anshu-jain-639aj/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-sm">LinkedIn</h4>
                <p className="text-gray-400 text-xs">Connect professionally</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/anshujain0"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-sm">GitHub</h4>
                <p className="text-gray-400 text-xs">Check my projects</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:jainanshu814@gmail.com"
              className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-lg hover:shadow-pink-500/20"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-sm">Email</h4>
                <p className="text-gray-400 text-xs">Direct message</p>
              </div>
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default App;