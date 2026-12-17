import { mediaClient } from '@/api/APIClients';
import {
  Video,
  VideoCategory,
  VideoPlaylist,
  VideoSpeaker,
} from '@/types/media.types';

type GetLatestVideosResponse = {
  data: Video[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type GetFeaturedSpeakersResponse = {
  data: VideoSpeaker[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type GetCategoriesResponse = {
  data: VideoCategory[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type PlaylistResponse = {
  data: VideoPlaylist[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type MediaSearchResponse = {
  data: {
    speakers: VideoSpeaker[];
    videos: Video[];
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

// Videos
export async function getLatestVideos(
  page = 1,
  limit = 5,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/latest?page=${page}&limit=${limit}`,
  );

  return response.data;
}

export async function getMostViewedVideos(
  page = 1,
  limit = 5,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/most-viewed?page=${page}&limit=${limit}`,
  );

  return response.data;
}

export async function getRelatedVideos(
  videoId: string,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/${videoId}/related`,
  );
  return response.data;
}

export async function watchVideo(videoId: string): Promise<void> {
  await mediaClient.get(`/videos/${videoId}/watch`);
}

export async function getFeaturedVideos(): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    '/videos/featured?page=1&limit=5',
  );

  return response.data;
}

// Speakers
export async function getFeaturedSpeakers(): Promise<GetFeaturedSpeakersResponse> {
  const response = await mediaClient.get<GetFeaturedSpeakersResponse>(
    '/speakers/featured?page=1&limit=5',
  );

  return response.data;
}

export async function getAllSpeakers(
  page: number,
  limit = 24,
): Promise<GetFeaturedSpeakersResponse> {
  const response = await mediaClient.get<GetFeaturedSpeakersResponse>(
    `/speakers?page=${page}&limit=${limit}`,
  );
  return response.data;
}

export async function getSpeakerLatestVideos(
  speakerId: string,
  page: number,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/latest?speaker=${speakerId}&page=${page}&limit=3`,
  );

  return response.data;
}

export async function getSpeakerMostViewedVideos(
  speakerId: string,
  page: number,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/most-viewed?speaker=${speakerId}&page=${page}&limit=3`,
  );

  return response.data;
}

export async function getSpeakerPlaylists(
  speakerId: string,
  page: number,
  limit = 6,
): Promise<PlaylistResponse> {
  const response = await mediaClient.get<PlaylistResponse>(
    `/playlists?speaker=${encodeURIComponent(
      speakerId,
    )}&page=${page}&limit=${limit}`,
  );
  return response.data;
}

export async function getPlaylist(
  playlistId: string,
): Promise<{ data: VideoPlaylist }> {
  const response = await mediaClient.get<{ data: VideoPlaylist }>(
    `/playlists/${encodeURIComponent(playlistId)}`,
  );
  return response.data;
}

export async function searchMedia(
  query: string,
  page: number,
  limit = 10,
): Promise<MediaSearchResponse> {
  const response = await mediaClient.get<MediaSearchResponse>(
    `/search?q=${encodeURIComponent(query)}&limit=${limit}&page=${page}`,
  );
  return response.data;
}

export async function searchSpeakers(
  query: string,
  page: number,
  limit = 10,
): Promise<GetFeaturedSpeakersResponse> {
  const response = await mediaClient.get<GetFeaturedSpeakersResponse>(
    `/search/speakers?query=${encodeURIComponent(
      query,
    )}&page=${page}&limit=${limit}`,
  );
  return response.data;
}

export async function searchVideos(
  query: string,
  page: number,
  limit = 10,
): Promise<GetLatestVideosResponse> {
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/search/videos?query=${encodeURIComponent(
      query,
    )}&page=${page}&limit=${limit}`,
  );
  return response.data;
}

// categories
export async function getCategories(
  page: number,
  limit = 24,
): Promise<GetCategoriesResponse> {
  const response = await mediaClient.get<GetCategoriesResponse>(
    `/categories/main?page=${page}&limit=${limit}`,
  );
  return response.data;
}

export async function getSubCategories(
  parentId: string,
  page: number,
  limit = 24,
): Promise<GetCategoriesResponse> {
  const response = await mediaClient.get<GetCategoriesResponse>(
    `/categories/${encodeURIComponent(
      parentId,
    )}/subcategories?&page=${page}&limit=${limit}`,
  );
  return response.data;
}

export async function getCategoryVideos(
  categoryId: string,
  page: number,
  limit = 10,
): Promise<GetLatestVideosResponse> {
  console.log({ categoryId, page, limit });
  const response = await mediaClient.get<GetLatestVideosResponse>(
    `/videos/published?category=${categoryId}&page=${page}&limit=${limit}`,
  );
  return response.data;
}
