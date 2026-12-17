import { useEffect, useRef, useState } from 'react';

// Returns a ref for a wrapper element and the scale factor (wrapper width / designWidth),
// so fixed-size Figma artwork can shrink fluidly on small screens.
export default function useScale(designWidth) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setScale(el.clientWidth / designWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [designWidth]);
  return [ref, scale];
}
