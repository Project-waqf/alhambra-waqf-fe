import React, { useState } from "react";

export const useMuliStepForm = (steps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  function next() {
    setCurrentIndex((i) => {
      if (i >= steps.length - 1) return i;
      return i + 1;
    });
  }
  function back() {
    setCurrentIndex((i) => {
      if (i <= 0) return i;
      return i - 1;
    });
  }
  function goTo(index) {
    setCurrentIndex(index);
  }

  return {
    next,
    back,
    goTo,
    currentIndex,
    step: steps[currentIndex],
    steps,
    isFirstStep: currentIndex === 0,
    isLastStep: currentIndex === steps.length - 1,
    isSecStep: currentIndex === steps.length - 2,
  };
};
