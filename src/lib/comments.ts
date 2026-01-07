import { apiFetch } from "./api";
import type { Paginated, PublicComment } from "./types";

export const getPublicCommentsForPost = (
  postId: string,
  page: number,
  limit: number
) =>
  apiFetch<Paginated<PublicComment>>(
    `/api/public/posts/${postId}/comments?page=${page}&limit=${limit}`
  );
