import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { getPublicPostBySlug } from "@/lib/posts";
import { formatDate } from "@/utils/date";
import type { Metadata } from "next";
import { getPublicCommentsForPost } from "@/lib/comments";

type Props = {
  params: { slug: string };
  searchParams?: {
    commentsPage?: string;
    fromPage?: string;
    q?: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublicPostBySlug(params.slug).catch(() => null);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.content.slice(0, 150),
  };
}

export default async function PostPage({ params, searchParams }: Props) {
  const post = await getPublicPostBySlug(params.slug).catch(() => null);

  if (!post) {
    notFound();
  }

  const commentsPage = Math.max(1, Number(searchParams?.commentsPage ?? 1));
  const fromPage = Math.max(1, Number(searchParams?.fromPage ?? 1));
  const q = searchParams?.q;

  const commentsLimit = 3;

  const commentsRes = await getPublicCommentsForPost(
    post.id,
    commentsPage,
    commentsLimit
  );

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`/posts?page=${fromPage}${q ? `&q=${q}` : ""}`}
        title="Back to posts"
        className="text-lg text-accent rounded-md border bg-white px-2 pb-1 hover:bg-gray-50 w-fit"
      >
        ←
      </Link>
      <h1 className="text-3xl font-bold text-center">{post.title}</h1>

      {/* POST */}
      <article className="rounded-xl border border-grayui/20 bg-white p-6">
        <p className="text-sm text-grayui text-right">
          {formatDate(post.publishedAt)} • {post.author.firstName}{" "}
          {post.author.lastName}
        </p>

        <div className="prose max-w-none mt-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>

      {/* COMMENTS */}
      <section
        className="rounded-xl border border-grayui/20 bg-white p-6"
        id="comments"
      >
        <h2 className="text-lg font-semibold">Comments</h2>

        {/* Comment form – SSR PURE */}
        <form
          action={`/posts/${params.slug}/comment`}
          method="POST"
          className="mt-4 grid gap-3"
        >
          <input
            name="authorName"
            required
            minLength={2}
            placeholder="Your name"
            className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          />

          <input
            name="authorEmail"
            type="email"
            required
            placeholder="Your email"
            className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          />

          <textarea
            name="content"
            required
            minLength={1}
            placeholder="Write a comment..."
            className="rounded-md border px-3 py-2 text-sm min-h-[110px] focus:outline-none focus:ring-2 focus:ring-accent/50"
          />

          <button
            type="submit"
            className="w-fit rounded-md bg-accent px-4 py-2 text-white text-sm"
          >
            Submit comment
          </button>
        </form>

        {/* Comments list */}
        <div className="mt-6 grid gap-4">
          {commentsRes.data.length === 0 ? (
            <p className="py-6 text-center text-grayui">No comments yet.</p>
          ) : (
            commentsRes.data.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-grayui/20 p-4"
              >
                <div className="flex justify-between gap-4">
                  <p className="text-sm font-medium">{c.authorName}</p>
                  <p className="text-xs text-grayui">
                    {formatDate(c.createdAt)}
                  </p>
                </div>

                <p className="mt-3 text-sm whitespace-pre-wrap">{c.content}</p>

                {c.reply ? (
                  <div className="mt-4 pl-4 border-l border-grayui/20 grid gap-3">
                    <div key={c.reply.id} className="rounded-md bg-bgui p-3">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium">
                            {c.reply.authorName}
                          </p>
                        </div>
                        <p className="text-xs text-grayui">
                          {formatDate(c.reply.createdAt)}
                        </p>
                      </div>
                      <p className="mt-1 text-sm whitespace-pre-wrap">
                        {c.reply.content}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            ))
          )}

          {commentsRes.pagination.pages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <Link
                prefetch={false}              
                href={`/posts/${params.slug}?commentsPage=${
                  commentsPage - 1
                }#comments`}
                className={`px-3 py-1 rounded border ${
                  commentsPage <= 1 ? "pointer-events-none opacity-40" : ""
                }`}
              >
                Prev
              </Link>

              <span className="text-sm text-grayui">
                Page {commentsPage} of {commentsRes.pagination.pages}
              </span>

              <Link
                prefetch={false}
                href={`/posts/${params.slug}?commentsPage=${
                  commentsPage + 1
                }#comments`}
                className={`px-3 py-1 rounded border ${
                  commentsPage >= commentsRes.pagination.pages
                    ? "pointer-events-none opacity-40"
                    : ""
                }`}
              >
                Next
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
