import { useState } from "react";

import {
  Heart,
  Download,
  Eye,
  X,
} from "lucide-react";

export default function DogCard({
  image,
  isFavorite,
  onToggleFavorite,
}) {

  const [showImage, setShowImage] = useState(false);

  const downloadImage = async () => {
    try {

      const response = await fetch(image);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "dog-image.jpg";

      link.click();

      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.log("Download failed", error);
    }
  };

  return (
    <>
      <div className="relative group rounded-2xl overflow-hidden border border-white/20 bg-[#20243A]">

        {/* Dog Image */}
        <img
          src={image}
          alt="Dog"
          loading="lazy"
          className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Favorite */}
        <button
          onClick={() => onToggleFavorite(image)}
          className="absolute top-3 right-3 bg-black/50 p-2 rounded-full text-white hover:scale-110 transition"
        >
          <Heart
            size={24}
            fill={isFavorite ? "#FFC400" : "none"}
            color={isFavorite ? "#FFC400" : "white"}
          />
        </button>

        {/* Actions */}
        <div className="absolute bottom-0 left-0 w-full bg-black/70 text-white flex items-center justify-around py-3">

          <button
            onClick={downloadImage}
            className="flex items-center gap-2 text-sm font-semibold hover:text-[#FFC400]"
          >
            <Download size={17} />
            Download
          </button>

          <div className="h-5 w-px bg-white/50"></div>

          <button
            onClick={() => setShowImage(true)}
            className="flex items-center gap-2 text-sm font-semibold hover:text-[#FFC400]"
          >
            <Eye size={18} />
            View
          </button>

        </div>

      </div>

      {/* Full Image Modal */}
      {showImage && (

        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-5"
          onClick={() => setShowImage(false)}
        >

          <button
            className="absolute top-6 right-6 text-white"
            onClick={() => setShowImage(false)}
          >
            <X size={35} />
          </button>

          <img
            src={image}
            alt="Full Dog"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
          />

        </div>

      )}

    </>
  );
}