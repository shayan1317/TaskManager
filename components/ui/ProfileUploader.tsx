"use client";

import React, { useState, useRef } from "react";
import { Camera, Check, X, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProfileUploaderProps {
  onUpload: (url: string) => void;
  currentImage?: string;
}

export const ProfileUploader = ({ onUpload, currentImage }: ProfileUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [isHovering, setIsHovering] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        setPreview(url);
        onUpload(url);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onUpload("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div 
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-all duration-300 overflow-hidden relative">
          {preview ? (
            <img src={preview} alt="Profile" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
          ) : (
            <Camera className="text-white/20 group-hover:text-primary/50 transition-colors" size={32} />
          )}
          
          <AnimatePresence>
            {isHovering && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
              >
                <Upload className="text-white" size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {preview && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={clearImage}
            className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 shadow-lg border-2 border-[#050505] hover:bg-red-600 transition-colors"
          >
            <X size={12} className="text-white" />
          </motion.button>
        )}

        {!preview && (
          <div className="absolute -bottom-2 -right-2 bg-primary rounded-xl p-2 shadow-lg border-2 border-[#050505]">
            <Upload size={14} className="text-white" />
          </div>
        )}
      </div>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*"
        onChange={handleFileChange}
      />
      
      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
        {preview ? "Click to change photo" : "Upload profile photo"}
      </p>
    </div>
  );
};
