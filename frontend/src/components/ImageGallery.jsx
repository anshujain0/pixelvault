import { useState, useEffect } from 'react';
import { Contract } from 'ethers';
import { motion, AnimatePresence } from 'framer-motion';
import { getIPFSUrl, IPFS_GATEWAYS } from '../utils/ipfs';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/contract';

export default function ImageGallery({ provider, account, refresh }) {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (account && provider) fetchUserImages();
  }, [account, provider, refresh]);

  const fetchUserImages = async () => {
    try {
      setIsLoading(true);
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const photoIds = await contract.getUserPhotos(account);
      
      if (photoIds.length === 0) {
        setImages([]);
        return setIsLoading(false);
      }

      const fetchedImages = await Promise.all(
        photoIds.map(async (id) => {
          const photo = await contract.getPhoto(id);
          return {
            id: id.toString(),
            cid: photo.cid,
            filename: photo.filename,
            timestamp: Number(photo.timestamp),
          };
        })
      );

      setImages(fetchedImages.sort((a, b) => b.timestamp - a.timestamp));
    } catch (error) {
      console.error('Error fetching images:', error);
      alert('Failed to load images. Please refresh.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (cid, filename) => {
    for (let i = 0; i < IPFS_GATEWAYS.length; i++) {
      try {
        const response = await fetch(getIPFSUrl(cid, i));
        if (response.ok) {
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          link.click();
          window.URL.revokeObjectURL(url);
          return;
        }
      } catch (err) {
        console.log(`Gateway ${i} failed`);
      }
    }
    alert('Download failed. Please try again.');
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-12 border border-white/10 text-center">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 border-3 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white text-lg md:text-xl font-semibold">Loading gallery...</p>
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-12 border border-white/10 text-center">
        <p className="text-white text-lg md:text-xl">No images yet. Upload your first photo! 📸</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8" id="gallery">
        <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-[0.2em] text-center">
          Your Gallery ({images.length})
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <ImageCard 
              key={img.id} 
              image={img} 
              index={i} 
              onDownload={handleDownload}
              formatDate={formatDate}
              onImageClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Full Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white text-4xl hover:text-purple-400 transition-colors"
              >
                ✕
              </button>
              <img
                src={getIPFSUrl(selectedImage.cid, 0)}
                alt={selectedImage.filename}
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="mt-4 text-center">
                <p className="text-white text-xl font-semibold">{selectedImage.filename}</p>
                <p className="text-cyan-400 text-sm mt-2">{formatDate(selectedImage.timestamp)}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ImageCard({ image, index, onDownload, formatDate, onImageClick }) {
  const [imageUrl, setImageUrl] = useState(getIPFSUrl(image.cid, 0));
  const [imageError, setImageError] = useState(false);
  const [gatewayIndex, setGatewayIndex] = useState(0);

  const handleImageError = () => {
    if (gatewayIndex < IPFS_GATEWAYS.length - 1) {
      const nextIndex = gatewayIndex + 1;
      setGatewayIndex(nextIndex);
      setImageUrl(getIPFSUrl(image.cid, nextIndex));
    } else {
      setImageError(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
    >
      <div 
        className="relative overflow-hidden aspect-square bg-black/30 cursor-pointer"
        onClick={onImageClick}
      >
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center text-white/60">
            Failed to load
          </div>
        ) : (
          <motion.img
            src={imageUrl}
            alt={image.filename}
            onError={handleImageError}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <p className="text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            Click to view full size
          </p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="text-white font-semibold truncate text-sm">{image.filename}</h3>
        <p className="text-cyan-400 text-xs font-mono">
          {formatDate(image.timestamp)}
        </p>
        <div className="bg-black/30 p-2 rounded border border-white/10">
          <p className="text-purple-400 text-xs font-mono truncate">CID: {image.cid}</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDownload(image.cid, image.filename);
          }}
          className="w-full bg-gradient-to-r from-pink-500 to-pink-700 text-white px-4 py-2.5 rounded-xl font-bold hover:from-pink-600 hover:to-pink-800 transition-all duration-300 shadow-md hover:shadow-pink-500/50 uppercase tracking-wide text-xs"
        >
          Download
        </button>
      </div>
    </motion.div>
  );
}