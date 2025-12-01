import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';

const Slider = React.forwardRef(({ className, defaultValue = [0, 100], max = 100, step = 1, onChange, ...props }, ref) => {
  const [value, setValue] = React.useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleMinChange = (e) => {
    const newMin = Math.min(parseInt(e.target.value), value[1] - step);
    const newValue = [newMin, value[1]];
    setValue(newValue);
    if (onChange) onChange(newValue);
  };

  const handleMaxChange = (e) => {
    const newMax = Math.max(parseInt(e.target.value), value[0] + step);
    const newValue = [value[0], newMax];
    setValue(newValue);
    if (onChange) onChange(newValue);
  };

  const minPercent = (value[0] / max) * 100;
  const maxPercent = (value[1] / max) * 100;

  return (
    <div className={cn('relative flex w-full items-center h-8', className)} ref={ref}>
      {/* Track background */}
      <div className="absolute h-1.5 w-full rounded-full bg-gray-200" />
      
      {/* Active range fill */}
      <div
        className="absolute h-1.5 rounded-full bg-gray-900 transition-all"
        style={{
          left: `${minPercent}%`,
          width: `${maxPercent - minPercent}%`,
        }}
      />
      
      {/* Min input */}
      <input
        type="range"
        min="0"
        max={max}
        step={step}
        value={value[0]}
        onChange={handleMinChange}
        className="absolute top-0 left-0 h-2 w-full cursor-pointer appearance-none bg-transparent z-10 
          [&::-webkit-slider-thumb]:appearance-none 
          [&::-webkit-slider-thumb]:h-4 
          [&::-webkit-slider-thumb]:w-4 
          [&::-webkit-slider-thumb]:rounded-full 
          [&::-webkit-slider-thumb]:bg-gray-900 
          [&::-webkit-slider-thumb]:cursor-pointer 
          [&::-webkit-slider-thumb]:shadow-md 
          [&::-webkit-slider-thumb]:transition-all 
          [&::-webkit-slider-thumb]:hover:scale-125
          [&::-webkit-slider-thumb]:active:scale-125
          [&::-moz-range-thumb]:h-4 
          [&::-moz-range-thumb]:w-4 
          [&::-moz-range-thumb]:rounded-full 
          [&::-moz-range-thumb]:bg-gray-900 
          [&::-moz-range-thumb]:cursor-pointer 
          [&::-moz-range-thumb]:border-0 
          [&::-moz-range-thumb]:shadow-md"
        {...props}
      />
      
      {/* Max input */}
      <input
        type="range"
        min="0"
        max={max}
        step={step}
        value={value[1]}
        onChange={handleMaxChange}
        className="absolute top-0 left-0 h-2 w-full cursor-pointer appearance-none bg-transparent z-10
          [&::-webkit-slider-thumb]:appearance-none 
          [&::-webkit-slider-thumb]:h-4 
          [&::-webkit-slider-thumb]:w-4 
          [&::-webkit-slider-thumb]:rounded-full 
          [&::-webkit-slider-thumb]:bg-gray-900 
          [&::-webkit-slider-thumb]:cursor-pointer 
          [&::-webkit-slider-thumb]:shadow-md 
          [&::-webkit-slider-thumb]:transition-all 
          [&::-webkit-slider-thumb]:hover:scale-125
          [&::-webkit-slider-thumb]:active:scale-125
          [&::-moz-range-thumb]:h-4 
          [&::-moz-range-thumb]:w-4 
          [&::-moz-range-thumb]:rounded-full 
          [&::-moz-range-thumb]:bg-gray-900 
          [&::-moz-range-thumb]:cursor-pointer 
          [&::-moz-range-thumb]:border-0 
          [&::-moz-range-thumb]:shadow-md"
      />
    </div>
  );
});

Slider.displayName = 'Slider';

export { Slider };

