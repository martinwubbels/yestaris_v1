const sources = {
  mark: "/brand/yestaris-mark.png",
  word: "/brand/yestaris-word.png",
  lockup: "/brand/yestaris-lockup.png",
} as const;

export function Mark({
  variant = "mark",
  className = "h-9 w-auto",
}: {
  variant?: keyof typeof sources;
  className?: string;
}) {
  const named = variant !== "mark";
  return (
    <img
      src={sources[variant]}
      alt={named ? "Yestaris" : ""}
      aria-hidden={named ? undefined : true}
      className={className}
    />
  );
}
