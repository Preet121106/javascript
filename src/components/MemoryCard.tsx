import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface MemoryCardProps {
  year: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  // imageUrl: string;
}

export const MemoryCard: React.FC<MemoryCardProps> = ({
  year,
  title,
  description,
  icon,
  color,
  // imageUrl,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative p-6 rounded-2xl shadow-lg transition-all duration-500 cursor-pointer transform hover:scale-105 hover:shadow-xl ${color}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 bg-white bg-opacity-50 rounded-full mr-4">
          {icon}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">{year}</h3>
          <h4 className="text-lg font-semibold text-white opacity-90">{title}</h4>
        </div>
      </div>
      <p className="text-white opacity-80 leading-relaxed">{description}</p>
      
      {/* Memory Image */}
      <div className="relative overflow-hidden rounded-xl shadow-md">
        {/* <img
          src={imageUrl}
          alt={`Memory from ${year} - ${title}`}
          className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        /> */}
        <div className="absolute inset-0 bg-black bg-opacity-20 hover:bg-opacity-10 transition-all duration-300"></div>
      </div>
      
      {isHovered && (
        <div className="absolute top-2 right-2 animate-bounce">
          <Heart className="text-white fill-white opacity-70" size={20} />
        </div>
      )}
    </div>
  );
};