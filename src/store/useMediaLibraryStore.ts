import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { storage } from '@/utils/storage';
import { Video } from '@/types/media.types';

export type WatchedVideo = {
  video: Video;
  currentTime: number;
  duration: number;
  lastPlayedAt: number;
};

type MediaLibraryState = {
  favorites: Record<string, Video>;
  history: Record<string, WatchedVideo>;
  toggleFavorite: (video: Video) => void;
  isFavorite: (videoId: string) => boolean;
  saveProgress: (video: Video, currentTime: number, duration: number) => void;
  removeHistory: (videoId: string) => void;
};

const mmkvStorage: StateStorage = {
  getItem: key => storage.getString(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: key => storage.remove(key),
};

export const useMediaLibraryStore = create<MediaLibraryState>()(
  persist(
    (set, get) => ({
      favorites: {},
      history: {},
      toggleFavorite: video => set(state => {
        const favorites = { ...state.favorites };
        if (favorites[video._id]) delete favorites[video._id];
        else favorites[video._id] = video;
        return { favorites };
      }),
      isFavorite: videoId => Boolean(get().favorites[videoId]),
      saveProgress: (video, currentTime, duration) => {
        if (!Number.isFinite(currentTime) || currentTime < 0) return;
        set(state => {
          const history = { ...state.history };
          history[video._id] = {
            video,
            currentTime: Math.min(currentTime, duration || currentTime),
            duration: duration || history[video._id]?.duration || 0,
            lastPlayedAt: Date.now(),
          };
          const limitedHistory = Object.fromEntries(
            Object.entries(history)
              .sort(([, a], [, b]) => b.lastPlayedAt - a.lastPlayedAt)
              .slice(0, 50),
          );
          return { history: limitedHistory };
        });
      },
      removeHistory: videoId => set(state => {
        const history = { ...state.history };
        delete history[videoId];
        return { history };
      }),
    }),
    {
      name: 'media.library',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({ favorites: state.favorites, history: state.history }),
    },
  ),
);
