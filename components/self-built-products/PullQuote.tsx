export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display italic text-2xl md:text-3xl max-w-[26ch] my-10 text-ink dark:text-bone">
      {children}
    </p>
  );
}
