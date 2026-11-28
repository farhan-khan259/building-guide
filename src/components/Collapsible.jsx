import React, { useLayoutEffect, useRef } from "react";

export default function Collapsible({
  as: Tag,
  id,
  className,
  open,
  extraHeight = 0,
  children,
}) {
  const panel = useRef(null);

  useLayoutEffect(() => {
    const element = panel.current;
    if (!open) {
      element.style.maxHeight = "";
      return;
    }

    function resize() {
      element.style.maxHeight = `${element.scrollHeight + extraHeight}px`;
    }

    resize();
    const observer = new ResizeObserver(resize);
    Array.from(element.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [open, extraHeight]);

  return (
    <Tag ref={panel} id={id} className={className}>
      {children}
    </Tag>
  );
}
