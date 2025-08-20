import React from "react";

const SkeletonCard = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl animate-pulse">
      {/* Image Skeleton */}
      <div className="relative">
        <div className="w-full h-[400px] bg-gray-700 animate-shimmer"></div>
        
        {/* Rating Badge Skeleton */}
        <div className="absolute top-4 right-4 bg-gray-600 rounded-full w-16 h-8"></div>
        
        {/* Year Badge Skeleton */}
        <div className="absolute top-4 left-4 bg-gray-600 rounded-full w-20 h-8"></div>
      </div>

      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Title Skeleton */}
        <div className="space-y-2">
          <div className="h-6 bg-gray-700 rounded w-3/4 animate-shimmer"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2 animate-shimmer"></div>
        </div>
        
        {/* Buttons Skeleton */}
        <div className="flex items-center justify-between pt-4">
          <div className="h-10 bg-gray-700 rounded-full w-24 animate-shimmer"></div>
          <div className="h-10 bg-gray-700 rounded-full w-20 animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
