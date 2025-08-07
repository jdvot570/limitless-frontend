"use client";

import React from "react";
import { Button } from "./button";

interface RatingProps {
  value?: number;
  onValueChange: (value: number) => void;
  max?: number;
  min?: number;
  className?: string;
}

export function Rating({ 
  value = 0, 
  onValueChange, 
  max = 10, 
  min = 1, 
  className = "" 
}: RatingProps) {
  const ratings = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  return (
    <div className={`flex flex-wrap gap-3 justify-center ${className}`}>
      {ratings.map((rating) => (
        <Button
          key={rating}
          type="button"
          onClick={() => onValueChange(rating)}
          variant="outline"
          className={`
            w-12 h-12 rounded-lg border-2 font-medium text-lg transition-all duration-200 outline-none
            focus:ring-2 focus:ring-[#B8E3F0]/30
            ${
              value === rating
                ? "border-[#B8E3F0] bg-[#B8E3F0] text-black shadow-md"
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 focus:border-[#B8E3F0]"
            }
          `}
        >
          {rating}
        </Button>
      ))}
    </div>
  );
}