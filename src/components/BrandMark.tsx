interface BrandMarkProps {
  size?: number;
  className?: string;
}

export default function BrandMark({ size = 40, className = '' }: BrandMarkProps) {
  return (
    <img
      src="/favicon.svg"
      alt=""
      width={size}
      height={size}
      className={`block shrink-0 ${className}`.trim()}
      aria-hidden="true"
      draggable={false}
    />
  );
}
