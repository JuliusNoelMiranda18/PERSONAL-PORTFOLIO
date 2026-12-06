/* eslint-disable @next/next/no-img-element */

interface ThemedImageProps {
  light: string;
  dark: string;
  alt: string;
  className?: string;
  /** Extra classes applied to the dark variant only (e.g. "invert"). */
  darkClassName?: string;
  width?: number;
  height?: number;
}

/**
 * Renders a light and a dark asset and lets CSS pick one, so a theme change never flashes
 * or waits on React state.
 */
export default function ThemedImage({
  light,
  dark,
  alt,
  className = "",
  darkClassName = "",
  width,
  height,
}: ThemedImageProps) {
  return (
    <>
      <img
        src={light}
        alt={alt}
        width={width}
        height={height}
        className={`dark:hidden ${className}`}
      />
      <img
        src={dark}
        alt={alt}
        width={width}
        height={height}
        className={`hidden dark:block ${className} ${darkClassName}`}
      />
    </>
  );
}
