export type PublicPostListItem = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  createdAt: string;
  coverImage?: {
    url: string;
    name?: string | null;
  } | null;
  author: {
    firstName: string;
    lastName: string;
  };
};

export type PublicPost = PublicPostListItem & {
  content: string;
};

export type PublicComment = {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  parent: string | null;
  createdAt: string;
  reply?: PublicComment;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  pages: number;
};

export type Paginated<T> = {
  data: T[];
  pagination: Pagination;
};
