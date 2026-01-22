import { useEffect, useState } from "react";


  export const useDebounce=(value,delay=500)=>{
    // State and setters for debounced value
    const [debouncedValue, setDebouncedValue] = useState(value);
   console.log('useDebounce rendered with value:', value, 'and delay:', delay);
   
    useEffect(() => {
      console.log(`Debouncing value: ${value} with delay: ${delay}`);
      const timer = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => clearTimeout(timer);
    }, [value, delay]);
    return debouncedValue;
  }