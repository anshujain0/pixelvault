# 🖼️ PixelVault

**Decentralized Image Storage on Blockchain + IPFS**

PixelVault is a fully decentralized application (dApp) that allows users to securely store their images on IPFS with metadata recorded on the Ethereum blockchain. Built with React, Solidity, and modern Web3 technologies.

![PixelVault Banner](https://via.placeholder.com/1200x400/1B103F/FFFFFF?text=PixelVault+-+Decentralized+Image+Storage)

## ✨ Features

- 🔐 **Wallet Integration** - Connect via MetaMask
- 📤 **IPFS Upload** - Store images on decentralized IPFS network
- ⛓️ **Blockchain Storage** - Immutable metadata on Ethereum
- 🖼️ **Personal Gallery** - View only your uploaded images
- 📥 **Download Anytime** - Retrieve images from IPFS
- 🎨 **Modern UI** - Glassmorphism design with smooth animations
- 📱 **Responsive** - Works on all devices

## 🛠️ Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- Framer Motion
- Ethers.js v6

**Blockchain:**
- Solidity ^0.8.20
- Ethereum Sepolia Testnet

**Storage:**
- IPFS via Pinata

## 🚀 Quick Start

### Prerequisites

- Node.js v16+
- MetaMask browser extension
- Pinata account (free tier)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/anshujain0/pixelvault.git
cd pixelvault
```

2. **Install dependencies**
```bash
cd frontend
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your Pinata credentials:
```
VITE_PINATA_API_KEY=your_api_key
VITE_PINATA_SECRET_KEY=your_secret_key
```

4. **Update contract address**

Edit `frontend/src/config/contract.js` and replace with your deployed contract address.

5. **Run the app**
```bash
npm run dev
```

Visit `http://localhost:5173`

## 📝 Smart Contract Deployment

The smart contract is located in `contracts/PixelVault.sol`

### Deploy using Remix:

1. Go to [Remix IDE](https://remix.ethereum.org/)
2. Create new file `PixelVault.sol`
3. Copy contract code from `contracts/PixelVault.sol`
4. Compile with Solidity `^0.8.20`
5. Deploy to Sepolia testnet via MetaMask
6. Copy contract address to `frontend/src/config/contract.js`

## 📖 How It Works

1. **Connect Wallet** - Link your MetaMask wallet
2. **Upload Image** - Select an image from your device
3. **IPFS Storage** - Image uploaded to IPFS, returns CID
4. **Blockchain Record** - CID + metadata saved to smart contract
5. **View Gallery** - See all your uploaded images
6. **Download** - Retrieve images anytime from IPFS

## 🎯 Project Structure
```
pixelvault/
├── contracts/              # Smart contracts
│   └── PixelVault.sol
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── config/        # Contract config
│   │   ├── utils/         # Helper functions
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🔐 Security Features

- Wallet-based authentication
- User-specific image access
- Immutable blockchain records
- Decentralized IPFS storage
- No central server or database

## 🤝 Connect With Me

- **LinkedIn**: [Anshu Jain](https://www.linkedin.com/in/anshu-jain-639aj/)
- **GitHub**: [anshujain0](https://github.com/anshujain0)
- **Email**: jainanshu814@gmail.com

## 📄 License

MIT License - feel free to use this project for learning or building your own dApps!

## 🙏 Acknowledgments

Built with ❤️ by Anshu Jain — Security First, Decentralized Always

---

**⭐ Star this repo if you find it helpful!**