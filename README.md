# 🖼️ PixelVault - Decentralized Image Storage

<div align="center">

![PixelVault Banner](https://img.shields.io/badge/Web3-Decentralized-blueviolet?style=for-the-badge)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=for-the-badge&logo=solidity)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum)
![IPFS](https://img.shields.io/badge/IPFS-Pinata-65C2CB?style=for-the-badge&logo=ipfs)

**🚀 [Live Demo](https://pixelvault-app.vercel.app/) | 📖 [Documentation](#features) | 🎥 [Video Demo](#demo)**

*Your memories, forever on the blockchain. Safe, private, and truly yours.*

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Smart Contract](#smart-contract)
- [Environment Setup](#environment-setup)
- [Deployment](#deployment)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## 🌟 Overview

**PixelVault** is a fully decentralized image storage application built on Ethereum blockchain and IPFS. Unlike traditional cloud storage services, PixelVault gives you complete ownership and control over your images—no middlemen, no data mining, just pure decentralization.

### Why PixelVault?

- ✅ **True Ownership** - Your images, your keys, your control
- ✅ **Decentralized Storage** - Files stored on IPFS, not centralized servers
- ✅ **Blockchain Verified** - Immutable proof of ownership on Ethereum
- ✅ **Privacy First** - Only you can access your uploaded images
- ✅ **Censorship Resistant** - No single entity can delete your data
- ✅ **Forever Available** - As long as IPFS exists, your images exist

---

## ✨ Features

### Core Functionality
- 🔐 **MetaMask Integration** - Seamless wallet connection with auto-reconnect
- 📤 **IPFS Upload** - Store images on decentralized IPFS network via Pinata
- ⛓️ **Blockchain Recording** - Store metadata (CID, filename, timestamp) on Ethereum
- 🖼️ **Personal Gallery** - View all your uploaded images with timestamps
- 📥 **Direct Download** - Retrieve images anytime from IPFS
- 🔄 **Multi-Gateway Fallback** - Automatic fallback across multiple IPFS gateways

### User Experience
- 🎨 **Modern UI/UX** - Glassmorphism design with smooth animations
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- 🌐 **Network Auto-Switch** - Automatically prompts to switch to Sepolia testnet
- ⚡ **Real-time Updates** - Gallery refreshes automatically after upload
- 🖱️ **Click-to-View** - Full-screen image modal on click
- ✅ **Upload Animations** - Beautiful success animations and loading states
- 🔌 **Session Management** - Smart disconnect/reconnect logic

### Security & Privacy
- 🔒 **Wallet-based Authentication** - No passwords, no user accounts
- 👤 **Private by Default** - Only wallet owner can view their images
- 🛡️ **Immutable Records** - Blockchain guarantees data integrity
- 🔐 **Decentralized** - No single point of failure

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI Framework |
| **Vite** | 5.4.2 | Build Tool & Dev Server |
| **Tailwind CSS** | 3.4.1 | Styling Framework |
| **Framer Motion** | 11.x | Animations |
| **Ethers.js** | 6.13.2 | Ethereum Interaction |

### Blockchain
| Technology | Version | Purpose |
|------------|---------|---------|
| **Solidity** | ^0.8.20 | Smart Contract Language |
| **Ethereum** | Sepolia Testnet | Blockchain Network |
| **Remix IDE** | - | Contract Deployment |

### Storage & APIs
| Technology | Purpose |
|------------|---------|
| **IPFS** | Decentralized File Storage |
| **Pinata** | IPFS Pinning Service |
| **Multiple Gateways** | Redundancy & Reliability |

### Deployment
| Platform | Purpose |
|----------|---------|
| **Vercel** | Frontend Hosting |
| **Ethereum Sepolia** | Smart Contract Hosting |

---

## 🏗️ Architecture
```
┌─────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                     │
│  • User Interface                                       │
│  • Wallet Connection (MetaMask)                         │
│  • IPFS Upload via Pinata API                           │
│  • Smart Contract Interaction via Ethers.js             │
└───────────────┬─────────────────┬───────────────────────┘
                │                 │
                ↓                 ↓
    ┌───────────────────┐  ┌──────────────────┐
    │  IPFS (Storage)   │  │  Ethereum Sepolia│
    │                   │  │  (Smart Contract)│
    │ • Image Files     │  │                  │
    │ • Returns CID     │  │ • Metadata       │
    │ • Multi-Gateway   │  │ • Ownership      │
    └───────────────────┘  └──────────────────┘
```

### Data Flow

1. **Upload Flow:**
```
   User → Select Image → Upload to IPFS → Get CID → 
   Store CID on Blockchain → Confirmation → Gallery Update
```

2. **Retrieval Flow:**
```
   User → Connect Wallet → Fetch Photo IDs from Contract → 
   Get Metadata → Load Images from IPFS → Display Gallery
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have:

- **Node.js** v16 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **MetaMask** browser extension ([Install](https://metamask.io/download/))
- **Sepolia ETH** for gas fees ([Faucet](https://sepoliafaucet.com/))
- **Pinata Account** (free tier) ([Sign Up](https://pinata.cloud/))

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/anshujain0/pixelvault.git
   cd pixelvault
```

2. **Navigate to frontend**
```bash
   cd frontend
```

3. **Install dependencies**
```bash
   npm install
```

4. **Configure environment variables**
```bash
   cp .env.example .env
```

5. **Edit `.env` file with your credentials:**
```env
   VITE_PINATA_API_KEY=your_pinata_api_key_here
   VITE_PINATA_SECRET_KEY=your_pinata_secret_key_here
```

6. **Update contract configuration**
   
   Open `frontend/src/config/contract.js` and update:
```javascript
   export const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
```

7. **Start development server**
```bash
   npm run dev
```

8. **Open browser**
   
   Navigate to `http://localhost:5173`

---

## 📜 Smart Contract

### Contract Details

- **Network:** Ethereum Sepolia Testnet
- **Contract Address:** `0xYourContractAddress` *(Update in config)*
- **Compiler Version:** Solidity ^0.8.20
- **License:** MIT

### Contract Features
```solidity
contract PixelVault {
    struct Photo {
        string cid;           // IPFS hash
        string filename;      // Original filename
        uint40 timestamp;     // Upload time
        address owner;        // Photo owner
    }
    
    // Main Functions
    function uploadPhoto(string _cid, string _filename) external returns (uint256);
    function getUserPhotos(address _user) external view returns (uint256[]);
    function getPhoto(uint256 _photoId) external view returns (Photo memory);
}
```

### Deployment Guide

1. **Open Remix IDE:** [https://remix.ethereum.org/](https://remix.ethereum.org/)

2. **Create new file:** `PixelVault.sol`

3. **Copy contract code** from `contracts/PixelVault.sol`

4. **Compile:**
   - Select Solidity Compiler (left panel)
   - Choose compiler version `0.8.20+`
   - Click "Compile PixelVault.sol"

5. **Deploy:**
   - Select "Deploy & Run Transactions"
   - Environment: "Injected Provider - MetaMask"
   - Ensure MetaMask is on Sepolia network
   - Click "Deploy"
   - Confirm transaction in MetaMask

6. **Copy contract address** and update `frontend/src/config/contract.js`

### Verify Contract (Optional)

1. Go to [Sepolia Etherscan](https://sepolia.etherscan.io/)
2. Search your contract address
3. Click "Contract" → "Verify and Publish"
4. Follow verification steps

---

## 🔧 Environment Setup

### Required Environment Variables

Create a `.env` file in the `frontend` folder:
```env
# Pinata IPFS Credentials
VITE_PINATA_API_KEY=your_pinata_api_key
VITE_PINATA_SECRET_KEY=your_pinata_secret_key
```

### Getting Pinata API Keys

1. Sign up at [Pinata.cloud](https://pinata.cloud/)
2. Go to **API Keys** section
3. Click **New Key**
4. Enable `pinFileToIPFS` permission
5. Copy API Key and Secret Key

### MetaMask Setup

1. Install [MetaMask Extension](https://metamask.io/download/)
2. Create or import wallet
3. Switch to **Sepolia Test Network**
4. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com/)

---

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
```bash
   npm install -g vercel
```

2. **Deploy:**
```bash
   cd frontend
   vercel
```

3. **Add environment variables in Vercel dashboard:**
   - Go to Project Settings → Environment Variables
   - Add `VITE_PINATA_API_KEY` and `VITE_PINATA_SECRET_KEY`

4. **Redeploy:**
```bash
   vercel --prod
```

### Deploy to Netlify

1. **Build the project:**
```bash
   npm run build
```

2. **Deploy `dist` folder** to Netlify via drag-and-drop or CLI

3. **Configure environment variables** in Netlify dashboard

---

## 🎯 How It Works

### Step-by-Step User Journey

1. **Connect Wallet**
   - Click "Connect Wallet" button
   - MetaMask popup appears
   - Approve connection
   - Wallet address displayed

2. **Automatic Network Check**
   - If not on Sepolia, warning appears
   - Click "Switch" to change network
   - Or switch manually in MetaMask

3. **Upload Image**
   - Click "Choose Image"
   - Select file from device
   - Preview appears
   - Click "Upload to Blockchain"
   - Image uploads to IPFS (gets CID)
   - Transaction sent to smart contract
   - Confirm in MetaMask
   - Success animation shows

4. **View Gallery**
   - All uploaded images display automatically
   - Shows filename, timestamp, IPFS CID
   - Click image for full-screen view
   - Click "Download" to save locally

5. **Disconnect**
   - Click wallet address → "Disconnect"
   - Session ends (no auto-reconnect until page refresh)

---

## 📸 Screenshots

### Landing Page
![Landing Page](https://via.placeholder.com/800x450/1B103F/FFFFFF?text=Landing+Page+Screenshot)

### Upload Interface
![Upload](https://via.placeholder.com/800x450/1B103F/FFFFFF?text=Upload+Interface+Screenshot)

### Image Gallery
![Gallery](https://via.placeholder.com/800x450/1B103F/FFFFFF?text=Gallery+Screenshot)

### Network Warning
![Network Warning](https://via.placeholder.com/800x450/1B103F/FFFFFF?text=Network+Warning+Screenshot)

---

## 🗺️ Roadmap

### Phase 1: Core Features ✅ (Completed)
- [x] MetaMask integration
- [x] IPFS upload via Pinata
- [x] Smart contract deployment
- [x] Personal gallery view
- [x] Download functionality
- [x] Network auto-switch

### Phase 2: Enhanced Features 🚧 (In Progress)
- [ ] Image encryption before upload
- [ ] Shared albums (grant access to specific addresses)
- [ ] ENS name support
- [ ] Multiple wallet support (WalletConnect, Coinbase Wallet)
- [ ] Image tags and search functionality

### Phase 3: Advanced Features 🔮 (Planned)
- [ ] NFT minting from uploaded images
- [ ] Image compression options
- [ ] Batch upload
- [ ] Gas optimization
- [ ] Mobile app (React Native)
- [ ] Multi-chain support (Polygon, Arbitrum)

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
```bash
   git checkout -b feature/AmazingFeature
```
3. **Commit your changes**
```bash
   git commit -m 'Add some AmazingFeature'
```
4. **Push to the branch**
```bash
   git push origin feature/AmazingFeature
```
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style
- Write clean, commented code
- Test thoroughly before submitting
- Update documentation if needed

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.
```
MIT License

Copyright (c) 2025 Anshu Jain

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🙏 Acknowledgments

- **Ethereum Foundation** - For the blockchain infrastructure
- **IPFS & Pinata** - For decentralized storage
- **MetaMask** - For wallet integration
- **Vercel** - For hosting and deployment
- **React & Vite** - For the amazing developer experience

---

## 📞 Contact

**Anshu Jain**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/anshu-jain-639aj/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/anshujain0)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:jainanshu814@gmail.com)

**Project Link:** [https://github.com/anshujain0/pixelvault](https://github.com/anshujain0/pixelvault)

**Live Demo:** [https://pixelvault-app.vercel.app/](https://pixelvault-app.vercel.app/)

---

<div align="center">

### Built with ❤️ by Anshu Jain

**Security First, Decentralized Always**

⭐ **Star this repo if you find it helpful!** ⭐

</div>