import { useState } from 'react';
import { Contract } from 'ethers';
import { motion, AnimatePresence } from 'framer-motion';
import { uploadToIPFS } from '../utils/ipfs';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/contract';
import { checkAndSwitchNetwork } from '../utils/network';

export default function ImageUpload({ signer, onUploadSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) return alert('Please select an image file');
    if (file.size > 10 * 1024 * 1024) return alert('File size must be less than 10MB');

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert('Please select an image first');

    try {
      setIsUploading(true);
      
      // Check and switch to Sepolia before upload
      setUploadStatus('🔄 Checking network...');
      try {
        await checkAndSwitchNetwork();
      } catch (error) {
        setUploadStatus('');
        setIsUploading(false);
        alert('Please switch to Sepolia network in MetaMask to upload images.');
        return;
      }

      setUploadStatus('⏳ Uploading to IPFS...');

      const cid = await uploadToIPFS(selectedFile);
      setUploadStatus('💾 Saving to blockchain...');

      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      const tx = await contract.uploadPhoto(cid, selectedFile.name);
      
      setUploadStatus('⌛ Confirming transaction...');
      await tx.wait();

      setUploadStatus('');
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedFile(null);
        setPreview(null);
        onUploadSuccess();
      }, 3000);

    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus('❌ Upload failed');
      
      if (error.code === 'ACTION_REJECTED') {
        alert('Transaction cancelled by user.');
      } else if (error.message.includes('network')) {
        alert('Network error. Please make sure you are on Sepolia network.');
      } else {
        alert('Upload failed. Please try again.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10" id="upload">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-6 uppercase tracking-[0.2em] text-center">
        Upload Image to IPFS
      </h2>

      <div className="space-y-5">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={isUploading}
          id="fileInput"
          className="hidden"
        />
        
        <button
          onClick={() => document.getElementById('fileInput').click()}
          disabled={isUploading}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-4 rounded-xl font-bold hover:from-purple-600 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 uppercase tracking-wider flex items-center justify-center gap-3"
        >
          <span className="text-2xl">📁</span>
          Choose Image
        </button>
        
        <div className={`text-center p-3 rounded-lg border text-sm ${selectedFile ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400' : 'bg-white/5 border-white/10 border-dashed text-gray-400'}`}>
          {selectedFile ? `✓ ${selectedFile.name}` : 'No Image Selected'}
        </div>

        {preview && (
          <div className="space-y-2">
            <p className="text-white font-semibold uppercase tracking-wide text-sm">Preview:</p>
            <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-xl border-2 border-white/20" />
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!selectedFile || isUploading}
          className={`w-full px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg uppercase tracking-wider ${
            selectedFile && !isUploading
              ? 'bg-gradient-to-r from-cyan-500 to-cyan-700 hover:from-cyan-600 hover:to-cyan-800 text-white hover:shadow-cyan-500/50'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
          }`}
        >
          {isUploading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">⏳</span>
              Uploading...
            </span>
          ) : '🚀 Upload to Blockchain'}
        </button>

        {uploadStatus && (
          <div className={`p-3 rounded-lg border text-center font-semibold text-sm ${
            uploadStatus.includes('❌')
              ? 'bg-red-500/20 border-red-500/50 text-red-400'
              : 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
          }`}>
            {uploadStatus}
          </div>
        )}
      </div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="bg-gradient-to-br from-green-500 to-emerald-600 p-12 rounded-3xl shadow-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-8xl mb-4"
              >
                ✅
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-2">Upload Successful!</h3>
              <p className="text-white/90">Your image is now on the blockchain</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}