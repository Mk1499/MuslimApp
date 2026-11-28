import React from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText, Screen } from '@/components/ui';
import VideoCard from '@/features/media/components/VideoCard/VideoCard.comp';
import { useMediaLibraryStore } from '@/store/useMediaLibraryStore';

export default function FavoriteVideos() {
  const { t } = useTranslation();
  const favorites = useMediaLibraryStore(state => state.favorites);
  const videos = Object.values(favorites);
  return (
    <Screen isInnerPage screenTitle={t('media.favorites')} scroll={false} withBottomSafeArea={false} padded>
      <FlatList
        data={videos}
        keyExtractor={video => video._id}
        renderItem={({ item }) => <View style={{ marginBottom: 16 }}><VideoCard video={item} /></View>}
        ListEmptyComponent={<AppText style={{ textAlign: 'center', marginTop: 24 }}>{t('media.noFavorites')}</AppText>}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
