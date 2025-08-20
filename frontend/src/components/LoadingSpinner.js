import React from "react";

const LoadingSpinner = ({ size = "medium", text = "Loading..." }) => {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-12 h-12",
    large: "w-16 h-16"
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        {/* Outer ring */}
        <div className={`${sizeClasses[size]} border-4 border-gray-600 border-t-blue-500 rounded-full animate-spin`}></div>
        
        {/* Inner ring */}
        <div className={`absolute inset-2 border-2 border-gray-700 border-b-purple-500 rounded-full animate-spin`} 
             style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
      </div>
      
      {text && (
        <p className="text-gray-400 text-sm font-medium animate-pulse">{text}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
