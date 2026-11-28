import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { YTPlayerProps } from './types';
import useMediaData from '@/api/queries/useMediaData';
import { YoutubeIframeRef } from 'react-native-youtube-iframe';
import { useMediaLibraryStore } from '@/store/useMediaLibraryStore';

const BORDER_WIDTH = 2;
const RADIUS = 14;

export default function YTPlayer({ videoId, id, video }: YTPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const playerRef = useRef<YoutubeIframeRef | null>(null);
  const durationRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const savedProgress = useMediaLibraryStore(state => state.history[id]);
  const savedPosition = savedProgress?.currentTime ?? 0;
  const startPosition = savedProgress && savedProgress.duration > 0 &&
    savedProgress.currentTime >= savedProgress.duration - 3
    ? 0
    : savedPosition;
  const saveProgress = useMediaLibraryStore(state => state.saveProgress);

  const { useWatchVideoQuery } = useMediaData();
  const { refetch } = useWatchVideoQuery(id);

  const persistPosition = useCallback(async () => {
    try {
      const [currentTime, duration] = await Promise.all([
        playerRef.current?.getCurrentTime(),
        playerRef.current?.getDuration(),
      ]);
      if (typeof currentTime === 'number') {
        durationRef.current = typeof duration === 'number' ? duration : durationRef.current;
        saveProgress(video, currentTime, durationRef.current);
      }
    } catch {
      // The player can be tearing down while the screen is closing.
    }
  }, [saveProgress, video]);

  const onStateChange = useCallback((state: string) => {
    if (state === 'playing') {
      if (!timerRef.current) timerRef.current = setInterval(persistPosition, 5000);
      void persistPosition();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      if (state === 'paused' || state === 'ended') void persistPosition();
    }
    if (state === 'ended') {
      setPlaying(false);
    } else if (state === 'unstarted') {
      refetch();
    }
  }, [persistPosition, refetch]);

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
    void persistPosition();
  }, [persistPosition]);

  // The ratio box decides the size; we only read it and hand the same numbers to the player
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize(prev =>
      prev && prev.width === width && prev.height === height
        ? prev
        : { width, height },
    );
  }, []);

  return (
    // Frame: border + radius only, no height, so it simply wraps the ratio box
    <View style={styles.frame}>
      <View style={styles.ratioBox} onLayout={onLayout}>
        {size && (
          <YoutubePlayer
            width={Math.floor(size.width)}
            height={Math.floor(size.height)}
            play={playing}
            videoId={videoId}
            onChangeState={onStateChange}
            ref={playerRef}
            initialPlayerParams={{ start: Math.floor(startPosition) }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: RADIUS,
    borderWidth: BORDER_WIDTH,
    borderColor: 'black',
    overflow: 'hidden',
    backgroundColor: 'black',
  },
  ratioBox: {
    width: '100%',
    aspectRatio: 16 / 9, // YouTube's player frame is always 16:9
    backgroundColor: 'black', // hides any sub-pixel rounding gap
    borderRadius: RADIUS - BORDER_WIDTH, // inner radius, so the corners stay clean on Android
    overflow: 'hidden',
  },
});
