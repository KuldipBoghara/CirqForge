export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-(--container-page) px-4 sm:px-6 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}
