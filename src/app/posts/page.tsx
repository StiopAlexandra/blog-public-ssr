import Link from "next/link";
import { getPublicPosts, searchPublicPosts } from "@/lib/posts";
import { formatDate } from "@/utils/date";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Posts",
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams?: { page?: string; q?: string };
}) {
  const page = Math.max(1, Number(searchParams?.page ?? 1));
  const q = (searchParams?.q ?? "").trim();
  const limit = 9;

  const res = q
    ? await searchPublicPosts(q, page, limit)
    : await getPublicPosts(page, limit);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Posts</h1>

      {/* Search (SSR-friendly) */}
      <form action="/posts" method="GET">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search posts"
          className="
            w-full rounded-md border border-gray-300
            px-3 py-2 text-sm
            focus:outline-none focus:ring-2 focus:ring-accent/50
          "
        />
      </form>

      {res.data.length === 0 ? (
        <div className="py-10 text-center text-grayui">No posts found.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {res.data.map((p) => (
            <Link
              key={p.id}
              prefetch={false}
              href={`/posts/${p.slug}?fromPage=${page}${q ? `&q=${q}` : ""}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-grayui/20 bg-white transition hover:shadow-md"
            >
              {/* Image */}
              {p.coverImage?.url ? (
                <img
                  src={p.coverImage.url}
                  alt={p.coverImage.name ?? "Cover"}
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="h-48 w-full bg-gray-100" />
              )}

              {/* Content */}
              <div className="flex flex-1 flex-col p-4">
                {/* Meta */}
                <div className="mb-2 flex items-center justify-between text-xs text-grayui">
                  <span>{formatDate(p.publishedAt)}</span>
                  <span>
                    {p.author.firstName} {p.author.lastName}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-lg font-semibold leading-snug">
                  {p.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      )}

      {res.pagination.pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link
            prefetch={false}
            className={`px-3 py-1 rounded border ${
              page <= 1 ? "pointer-events-none opacity-40" : ""
            }`}
            href={`/posts?page=${page - 1}${q ? `&q=${q}` : ""}`}
          >
            Prev
          </Link>

          <span className="text-sm text-grayui">
            Page {page} of {res.pagination.pages}
          </span>

          <Link
            prefetch={false}
            className={`px-3 py-1 rounded border ${
              page >= res.pagination.pages
                ? "pointer-events-none opacity-40"
                : ""
            }`}
            href={`/posts?page=${page + 1}${q ? `&q=${q}` : ""}`}
          >
            Next
          </Link>
        </div>
      )}
    </div>
  );
}
