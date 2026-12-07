import type { CSSProperties, ReactNode } from "react";

interface DetectProps {
  label?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: "corners" | "box";
  labelSide?: "top" | "bottom";
}

// The identity motif: a detection frame (corner brackets or a full box) with a
// class-label tab, the way an object detector annotates what it sees.
const Detect = ({
  label,
  children,
  className = "",
  style,
  variant = "corners",
  labelSide = "top",
}: DetectProps) => {
  return (
    <div
      className={`det ${variant === "box" ? "det-box" : ""} ${className}`}
      style={style}
    >
      {variant === "corners" && (
        <>
          <span aria-hidden="true" className="det-c det-tl" />
          <span aria-hidden="true" className="det-c det-tr" />
          <span aria-hidden="true" className="det-c det-bl" />
          <span aria-hidden="true" className="det-c det-br" />
        </>
      )}
      {label && (
        <span
          aria-hidden="true"
          className={`det-label ${labelSide === "bottom" ? "det-label-bottom" : ""}`}
        >
          {label}
        </span>
      )}
      {children}
    </div>
  );
};

export default Detect;
