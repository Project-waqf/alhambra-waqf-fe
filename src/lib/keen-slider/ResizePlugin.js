import { KeenSliderPlugin } from "keen-slider/react";

export const ResizePlugin = (slider) => {
  const observer = new ResizeObserver(() => {
    slider.update({ ...slider.options });
  });

  slider.on("created", () => {
    observer.observe(slider.container);
  });

  slider.on("destroyed", () => {
    observer.unobserve(slider.container);
  });
};
