import { apiClient } from "./client";
import { ArticleListParams, ArticleResponse, ArticlesResponse } from "../types/article";

export async function getArticles(params: ArticleListParams = {}): Promise<ArticlesResponse> {
  const response = await apiClient.get<ArticlesResponse>("/articles", { params });
  return response.data;
}

export async function getArticle(slug: string): Promise<ArticleResponse> {
  const response = await apiClient.get<ArticleResponse>(`/articles/${slug}`);
  return response.data;
}

export async function favoriteArticle(slug: string): Promise<ArticleResponse> {
  const response = await apiClient.post<ArticleResponse>(`/articles/${slug}/favorite`);
  return response.data;
}

export async function unfavoriteArticle(slug: string): Promise<ArticleResponse> {
  const response = await apiClient.delete<ArticleResponse>(`/articles/${slug}/favorite`);
  return response.data;
}
