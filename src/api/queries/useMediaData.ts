import { useInfiniteQuery, useQueries, useQuery } from '@tanstack/react-query';
import {
  getLatestVideos,
  getFeaturedVideos,
  getFeaturedSpeakers,
  getMostViewedVideos,
  getSpeakerLatestVideos,
  getSpeakerMostViewedVideos,
  getRelatedVideos,
  watchVideo,
  getAllSpeakers,
  searchMedia,
  searchSpeakers,
  searchVideos,
  getSpeakerPlaylists,
  getPlaylist,
  getCategories,
  getCategoryVideos,
  getSubCategories,
} from '@/api/funcs/media';

export default function useMediaData() {
  const useMediaDashboardQueries = () =>
    useQueries({
      queries: [
        {
          queryKey: ['latest-videos'],
          queryFn: () => getLatestVideos(),
        },
        {
          queryKey: ['featured-videos'],
          queryFn: () => getFeaturedVideos(),
        },
        {
          queryKey: ['most-viewed-videos'],
          queryFn: () => getMostViewedVideos(),
        },
        {
          queryKey: ['featured-speakers'],
          queryFn: () => getFeaturedSpeakers(),
        },
        {
          queryKey: ['latest-categories'],
          queryFn: () => getCategories(1, 5),
        },
      ],
      combine: results => ({
        data: {
          latestVideos: results[0]?.data,
          featuredVideos: results[1]?.data,
          mostViewedVideos: results[2]?.data,
          featuredSpeakers: results[3]?.data,
          latestCategories: results[4]?.data,
        },
        isLoading: results.some(result => result.isLoading),
        isError: results.some(result => result.isError),
        error: results.some(result => (result.isError ? result.error : null)),
        refetch: () => Promise.all(results.map(result => result.refetch())),
        isRefetching: results.some(result => result.isRefetching),
      }),
    });

  const useLatestVideosQuery = () =>
    useInfiniteQuery({
      queryKey: ['latest-videos-infinite'],
      queryFn: ({ pageParam = 1 }) => getLatestVideos(pageParam),
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5,
      getNextPageParam: lastPage => {
        const { pagination } = lastPage ?? [];
        const { page, totalPages } = pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
    });

  const useMostViewedVideosQuery = () =>
    useInfiniteQuery({
      queryKey: ['most-viewed-videos-infinite'],
      queryFn: ({ pageParam = 1 }) => getMostViewedVideos(pageParam),
      getNextPageParam: lastPage => {
        const { page, totalPages } = lastPage.pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5,
    });

  const useGetFeaturedSpeakersQuery = () =>
    useQuery({
      queryKey: ['featured-speakers'],
      queryFn: () => getFeaturedSpeakers(),
    });

  const useAllSpeakersQuery = () =>
    useInfiniteQuery({
      queryKey: ['all-speakers'],
      queryFn: ({ pageParam = 1 }) => getAllSpeakers(pageParam),
      getNextPageParam: lastPage => {
        const { page, totalPages } = lastPage.pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5,
    });

  const useAllCategriesQuery = () =>
    useInfiniteQuery({
      queryKey: ['all-categories'],
      queryFn: ({ pageParam = 1 }) => getCategories(pageParam, 20),
      getNextPageParam: lastPage => {
        const { page, totalPages } = lastPage.pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5,
    });

  const useMediaSearchQuery = (query: string) =>
    useInfiniteQuery({
      queryKey: ['media-search', query],
      queryFn: ({ pageParam = 1 }) => searchMedia(query, pageParam, 10),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const { page, totalPages } = lastPage.pagination ?? {};
        if (page && totalPages) {
          return page < totalPages ? page + 1 : undefined;
        }
        const resultCount =
          (lastPage.data.speakers?.length ?? 0) +
          (lastPage.data.videos?.length ?? 0);
        return resultCount >= 10 ? Number(lastPageParam) + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: !!query,
      staleTime: 1000 * 60 * 2,
    });

  const useSpeakerTopVideosQuery = (speakerId: string) =>
    useInfiniteQuery({
      queryKey: ['speaker-most-viewed-videos', speakerId],
      queryFn: ({ pageParam = 1 }) =>
        getSpeakerMostViewedVideos(speakerId, pageParam),
      getNextPageParam: lastPage => {
        const { pagination } = lastPage || [];
        const { page, totalPages } = pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    });

  const useSpeakerLatestVideosQuery = (speakerId: string) =>
    useInfiniteQuery({
      queryKey: ['speaker-latest-videos', speakerId],
      queryFn: ({ pageParam = 1 }) =>
        getSpeakerLatestVideos(speakerId, pageParam),
      getNextPageParam: lastPage => {
        const { pagination } = lastPage || [];
        const { page, totalPages } = pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    });

  const useSpeakerPlaylistsQuery = (speakerId: string) =>
    useInfiniteQuery({
      queryKey: ['speaker-playlists', speakerId],
      queryFn: ({ pageParam = 1 }) => getSpeakerPlaylists(speakerId, pageParam),
      getNextPageParam: lastPage => {
        const { page, totalPages } = lastPage.pagination ?? {};
        return page && totalPages && page < totalPages ? page + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: !!speakerId,
      staleTime: 1000 * 60 * 5,
    });

  const usePlaylistQuery = (playlistId: string) =>
    useQuery({
      queryKey: ['playlist', playlistId],
      queryFn: () => getPlaylist(playlistId),
      enabled: !!playlistId,
      staleTime: 1000 * 60 * 5,
    });

  const useRelatedVideosQuery = (videoId: string) =>
    useQuery({
      queryKey: ['related-videos', videoId],
      queryFn: () => getRelatedVideos(videoId),
      enabled: !!videoId,
      staleTime: 1000 * 60 * 5,
    });

  const useWatchVideoQuery = (videoId: string) =>
    useQuery({
      queryKey: ['watch-video', videoId],
      queryFn: () => watchVideo(videoId),
      enabled: false,
    });

  const useSearchSpeakers = (query: string) =>
    useInfiniteQuery({
      queryKey: ['search-speakers', query],
      queryFn: ({ pageParam = 1 }) => searchSpeakers(query, pageParam, 10),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const { page, totalPages } = lastPage.pagination ?? {};
        if (page && totalPages) {
          return page < totalPages ? page + 1 : undefined;
        }
        const resultCount = lastPage.data?.length ?? 0;
        return resultCount >= 10 ? Number(lastPageParam) + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: false,
      staleTime: 1000 * 60 * 2, // 2 minutes
    });

  const useSearchVideos = (query: string) =>
    useInfiniteQuery({
      queryKey: ['search-videos', query],
      queryFn: ({ pageParam = 1 }) => searchVideos(query, pageParam, 10),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const { page, totalPages } = lastPage.pagination ?? {};
        if (page && totalPages) {
          return page < totalPages ? page + 1 : undefined;
        }
        const resultCount = lastPage.data?.length ?? 0;
        return resultCount >= 10 ? Number(lastPageParam) + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: false,
      staleTime: 1000 * 60 * 2, // 2 minutes
    });

  const useCategoryVideosQuery = (categoryId: string) =>
    useInfiniteQuery({
      queryKey: ['category-videos', categoryId],
      queryFn: ({ pageParam = 1 }) =>
        getCategoryVideos(categoryId, pageParam, 10),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const { page, totalPages } = lastPage.pagination ?? {};
        if (page && totalPages) {
          return page < totalPages ? page + 1 : undefined;
        }
        const resultCount = lastPage.data?.length ?? 0;
        return resultCount >= 10 ? Number(lastPageParam) + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: !!categoryId,
      staleTime: 1000 * 60 * 2, // 2 minutes
    });

  const useSubCategoriesQuery = (categoryId: string) =>
    useInfiniteQuery({
      queryKey: ['sub-categories', categoryId],
      queryFn: ({ pageParam = 1 }) =>
        getSubCategories(categoryId, pageParam, 10),
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        const { page, totalPages } = lastPage.pagination ?? {};
        if (page && totalPages) {
          return page < totalPages ? page + 1 : undefined;
        }
        const resultCount = lastPage.data?.length ?? 0;
        return resultCount >= 10 ? Number(lastPageParam) + 1 : undefined;
      },
      initialPageParam: 1,
      enabled: !!categoryId,
      staleTime: 1000 * 60 * 2, // 2 minutes
    });

  return {
    useGetFeaturedSpeakersQuery,
    useAllSpeakersQuery,
    useMediaSearchQuery,
    useMediaDashboardQueries,
    useSpeakerTopVideosQuery,
    useSpeakerLatestVideosQuery,
    useSpeakerPlaylistsQuery,
    usePlaylistQuery,
    useRelatedVideosQuery,
    useWatchVideoQuery,
    useSearchSpeakers,
    useSearchVideos,
    useLatestVideosQuery,
    useMostViewedVideosQuery,
    useAllCategriesQuery,
    useCategoryVideosQuery,
    useSubCategoriesQuery,
  };
}
