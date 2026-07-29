import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[900px] mx-auto px-6 md:px-10 py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">404</p>
      <h1 className="font-display text-display-md mb-6">This page doesn&apos;t exist.</h1>
      <Link href="/" className="safelight-underline font-mono text-xs uppercase tracking-widest">
        Back home
      </Link>
    </div>
  );
}
