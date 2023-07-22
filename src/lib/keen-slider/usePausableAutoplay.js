import { useEffect, useState } from "react";
import { useInterval } from "usehooks-ts";

export const usePausableAutoplay = (
  slider,
  { interval = 2000, pauseInitially = false, pauseOnHover = false } = {},
) => {
  const [pause, setPause] = useState(pauseInitially);

  useInterval(
    () => {
      slider?.next?.();
    },
    pause ? null : interval,
  );

  useEffect(() => {
    if (slider && typeof slider.on === "function") {
      slider.on("dragStarted", () => {
        setPause(true);
      });
      slider.on("dragEnded", () => {
        setPause(false);
      });
      slider.on("animationStarted", () => {
        setPause(true);
      });
      slider.on("animationEnded", () => {
        setPause(false);
      });
    }
  }, [slider]);

  useEffect(() => {
    const onMouseOver = () => {
      if (pauseOnHover) {
        setPause(true);
      }
    };

    const onMouseOut = () => {
      if (pauseOnHover) {
        setPause(false);
      }
    };

    if (pauseOnHover && slider?.container) {
      slider.container.addEventListener("mouseover", onMouseOver);
      slider.container.addEventListener("mouseout", onMouseOut);
    }

    return () => {
      if (slider?.container) {
        slider.container.removeEventListener("mouseover", onMouseOver);
        slider.container.removeEventListener("mouseout", onMouseOut);
      }
    };
  }, [pauseOnHover, slider]);

  return [setPause];
};
