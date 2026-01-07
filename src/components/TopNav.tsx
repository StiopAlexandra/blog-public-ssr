import Link from "next/link";

export const TopNav = () => {
  return (
    <header className="border-b border-grayui/20 bg-white relative z-10">
      <div className="max-w-6xl mx-auto h-14 px-4 flex items-center justify-between">
        <Link href="/posts" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Blog logo" className="h-6 w-auto" />
          <span className="font-semibold text-lg">Blog</span>
        </Link>
      </div>
    </header>
  );
};
