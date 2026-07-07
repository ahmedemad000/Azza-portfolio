import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export default function Lightbox({ image, alt, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[999] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-8 cursor-pointer"
      >
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          src={image}
          alt={alt}
          className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
        />
        <button className="absolute top-8 right-8 text-cream/70 hover:text-cream text-3xl transition-colors">
          <FaTimes />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}