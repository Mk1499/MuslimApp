import React from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText, Screen } from '@/components/ui';
import VideoCard from '@/features/media/components/VideoCard/VideoCard.comp';
import { useMediaLibraryStore } from '@/store/useMediaLibraryStore';
import { useTheme } from '@/theme';
import createStyles from './styles';

export default function VideosHistory() {
  const { t } = useTranslation();
  const history = useMediaLibraryStore(state => state.history);
  const videos = Object.values(history);
  const theme = useTheme();
  const styles = createStyles();

  return (
    <Screen
      isInnerPage
      screenTitle={t('media.history')}
      scroll={false}
      withBottomSafeArea={false}
      padded
    >
      <FlatList
        data={videos}
        keyExtractor={video => video.video?._id}
        renderItem={({ item }) => (
          <View style={styles.cardCont}>
            <VideoCard video={item.video} />
            <View
              style={{
                height: 5,
                backgroundColor: theme.card.border,
                borderRadius: 3,
                marginTop: 8,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (item.currentTime / Math.max(item.duration, 1)) * 100,
                    ),
                  )}%`,
                  height: '100%',
                  backgroundColor: theme.text.brand,
                }}
              />
            </View>
            <AppText
              variant="caption"
              style={{ color: theme.text.muted, marginTop: 4 }}
            >
              {t('media.watchedProgress', {
                percent: Math.min(
                  100,
                  Math.round(
                    (item.currentTime / Math.max(item.duration, 1)) * 100,
                  ),
                ),
              })}
            </AppText>
          </View>
        )}
        ListEmptyComponent={
          <AppText style={{ textAlign: 'center', marginTop: 24 }}>
            {t('media.noHistory')}
          </AppText>
        }
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
