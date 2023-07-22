import { useState, useEffect } from "react";
import useIsInViewport from "use-is-in-viewport";

const useWasInViewPort = () => {
  const [wasScrolled, setWasScrolled] = useState(false);

  const [isInViewport, targetRef] = useIsInViewport();

  useEffect(() => {
    if (isInViewport && !wasScrolled) {
      setWasScrolled(true);
    }
  }, [isInViewport]);

  return [wasScrolled, targetRef];
};

export default useWasInViewPort;
