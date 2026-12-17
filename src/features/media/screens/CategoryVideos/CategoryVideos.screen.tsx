import { ActivityIndicator, FlatList, View } from 'react-native';
import { AppText, Screen } from '@/components/ui';
import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import ScreenNames from '@/navigation/ScreenNames';
import { MediaStackParamList } from '@/navigation/stacks/mediaStack';
import useMediaData from '@/api/queries/useMediaData';
import VideoCard from '../../components/VideoCard/VideoCard.comp';
import EmptyList from '@/components/common/EmptyList/EmptyList.comp';

export default function CategoryVideosScreen() {
  const { params } =
    useRoute<RouteProp<MediaStackParamList, ScreenNames.CategoryVideos>>();
  const { categoryId, categoryName } = params;

  const { useCategoryVideosQuery } = useMediaData();
  const { data, isLoading, isError, hasNextPage, fetchNextPage, error } =
    useCategoryVideosQuery(categoryId);

  return (
    <Screen isInnerPage screenTitle={categoryName} isLoading={isLoading}>
      <FlatList
        data={data?.pages?.flatMap(page => page.data) ?? []}
        keyExtractor={(item, index) => item._id ?? index.toString()}
        renderItem={({ item }) => (
          <View>
            <VideoCard video={item} />
          </View>
        )}
        onEndReached={() => {
          if (hasNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (isLoading ? <ActivityIndicator /> : null)}
        ListEmptyComponent={<EmptyList />}
      />
    </Screen>
  );
}
