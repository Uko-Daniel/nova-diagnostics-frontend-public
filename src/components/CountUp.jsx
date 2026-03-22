import React, { useState, useEffect } from "react";

const CountUp = ({ target, duration = 3000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const incrementTime = 40;
    const steps = duration / incrementTime;
    const stepValue = target / steps;
    
    const timer = setInterval(() => {
      setCount((prevCount) => {
        const nextCount = prevCount + stepValue;
        if (nextCount >= target) {
          clearInterval(timer);
          return target;
        }
        return nextCount;
      });
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{Math.floor(count).toLocaleString()}{suffix}</span>;
};

export default CountUp;
