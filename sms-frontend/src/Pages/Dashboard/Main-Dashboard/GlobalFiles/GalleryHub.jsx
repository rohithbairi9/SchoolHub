

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, ChevronLeft, ChevronRight } from "lucide-react";
// import "./GalleryHub.css";

// const GalleryHub = () => {
//   const [images, setImages] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(null);

//   // Fetch images
//   const fetchImages = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setImages(res.data.reverse());
//     } catch (err) {
//       console.error("Error fetching gallery", err);
//     }
//   };

//   useEffect(() => {
//     fetchImages();
//     const interval = setInterval(fetchImages, 60000);
//     return () => clearInterval(interval);
//   }, []);

//   // Lightbox navigation
//   const nextImage = () => {
//     setCurrentIndex((prev) => (prev + 1) % images.length);
//   };
//   const prevImage = () => {
//     setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   return (
//     <div className="gallery-page">
//       {/* Header */}
//       <h1 className="gallery-title">Gallery Hub</h1>

//       {/* Gallery */}
//       {images.length === 0 ? (
//         <p className="no-photos">No photos available.</p>
//       ) : (
//         <div className="gallery-container">
//           <div className="gallery-grid">
//             {images.map((img, idx) => (
//               <motion.div
//                 key={img._id || idx}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.6, delay: idx * 0.05 }}
//                 className="gallery-card"
//                 whileHover={{
//                   scale: 1.03,
//                   boxShadow: "0 8px 20px rgba(30, 60, 114, 0.4)",
//                 }}
//                 onClick={() => setCurrentIndex(idx)}
//               >
//                 <img
//                   src={img.url}
//                   alt={`gallery-${idx}`}
//                   className="gallery-image"
//                 />
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   whileHover={{ opacity: 0.15 }}
//                   className="gallery-shine"
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Lightbox */}
//       <AnimatePresence>
//         {currentIndex !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="lightbox-overlay"
//           >
//             {/* Close */}
//             <button
//               onClick={() => setCurrentIndex(null)}
//               className="lightbox-btn close-btn"
//             >
//               <X size={36} />
//             </button>

//             {/* Prev */}
//             <button onClick={prevImage} className="lightbox-btn prev-btn">
//               <ChevronLeft size={48} />
//             </button>

//             {/* Image */}
//             <motion.img
//               key={images[currentIndex]._id || currentIndex}
//               src={images[currentIndex].url}
//               alt="Enlarged"
//               initial={{ scale: 0.85 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.85 }}
//               transition={{ duration: 0.4 }}
//               className="lightbox-img"
//             />

//             {/* Next */}
//             <button onClick={nextImage} className="lightbox-btn next-btn">
//               <ChevronRight size={48} />
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default GalleryHub;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";   // ✅ import navigate hook
import "./GalleryHub.css";

const GalleryHub = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const navigate = useNavigate(); // ✅ initialize navigate

  // Fetch images
  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost:7000/gallery");
      setImages(res.data.reverse());
    } catch (err) {
      console.error("Error fetching gallery", err);
    }
  };

  useEffect(() => {
    fetchImages();
    const interval = setInterval(fetchImages, 60000);
    return () => clearInterval(interval);
  }, []);

  // Lightbox navigation
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="gallery-page">
      {/* Back to Dashboard Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="back-btn" 
      >
        ← Back to Dashboard
      </button>

      {/* Header */}
      <h1 className="gallery-title">Gallery Hub</h1>

      {/* Gallery */}
      {images.length === 0 ? (
        <p className="no-photos">No photos available.</p>
      ) : (
        <div className="gallery-container">
          <div className="gallery-grid">
            {images.map((img, idx) => (
              <motion.div
                key={img._id || idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="gallery-card"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 8px 20px rgba(30, 60, 114, 0.4)",
                }}
                onClick={() => setCurrentIndex(idx)}
              >
                <img
                  src={img.url}
                  alt={`gallery-${idx}`}
                  className="gallery-image"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.15 }}
                  className="gallery-shine"
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
          >
            {/* Close */}
            <button
              onClick={() => setCurrentIndex(null)}
              className="lightbox-btn close-btn"
            >
              <X size={36} />
            </button>

            {/* Prev */}
            <button onClick={prevImage} className="lightbox-btn prev-btn">
              <ChevronLeft size={48} />
            </button>

            {/* Image */}
            <motion.img
              key={images[currentIndex]._id || currentIndex}
              src={images[currentIndex].url}
              alt="Enlarged"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.4 }}
              className="lightbox-img"
            />

            {/* Next */}
            <button onClick={nextImage} className="lightbox-btn next-btn">
              <ChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryHub;

