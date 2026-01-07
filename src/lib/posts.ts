import { apiFetch } from "./api";
import type { Paginated, PublicPost, PublicPostListItem } from "./types";

export const getPublicPosts = (page: number, limit: number) =>
  apiFetch<Paginated<PublicPostListItem>>(
    `/api/public/posts?page=${page}&limit=${limit}`
  );

export const searchPublicPosts = (q: string, page: number, limit: number) =>
  apiFetch<Paginated<PublicPostListItem>>(
    `/api/public/posts/search?q=${encodeURIComponent(
      q
    )}&page=${page}&limit=${limit}`
  );

export const getPublicPostBySlug = (slug: string) =>
  apiFetch<PublicPost>(`/api/public/posts/${slug}`);
