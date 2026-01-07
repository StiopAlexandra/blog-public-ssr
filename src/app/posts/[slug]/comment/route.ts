import { redirect } from "next/navigation";

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const formData = await req.formData();

  const postRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/public/posts/${params.slug}`,
    { cache: "no-store" }
  );

  if (!postRes.ok) {
    throw new Error("Post not found");
  }

  const post = await postRes.json();

  const payload = {
    authorName: formData.get("authorName"),
    authorEmail: formData.get("authorEmail"),
    content: formData.get("content"),
  };

  await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/public/posts/${post.id}/comments`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  redirect(`/posts/${params.slug}#comments`);
}
