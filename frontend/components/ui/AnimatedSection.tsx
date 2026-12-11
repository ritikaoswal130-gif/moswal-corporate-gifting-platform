type Props = {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
};

/** Plain wrapper: entrance animations are switched off site-wide. */
export default function AnimatedSection({ children, className = "" }: Props) {
  return <div className={className}>{children}</div>;
}
