import { FlatList, ListRenderItem, ActivityIndicator } from 'react-native';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import makeStyles from './styles';
import { Screen } from '@/components/ui';
import { VideoCategory } from '@/types/media.types';
import CategoryCard from '../../components/CategoryCard/CategoryCard.comp';
import useMediaData from '@/api/queries/useMediaData';
import ScreenNames from '@/navigation/ScreenNames';
import { MediaStackParamList } from '@/navigation/stacks/mediaStack';
import { RouteProp, useRoute } from '@react-navigation/native';

export default function AllCategoriesScreen() {
  const { t } = useTranslation();
  const styles = makeStyles();
  const { params } =
    useRoute<RouteProp<MediaStackParamList, ScreenNames.SubCategories>>();
  const { useSubCategoriesQuery } = useMediaData();
  const { categoryId, categoryName } = params ?? {};
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useSubCategoriesQuery(categoryId);

  const renderItem = useCallback<ListRenderItem<VideoCategory>>(
    ({ item }) => <CategoryCard category={item} />,
    [],
  );

  return (
    <Screen isInnerPage screenTitle={categoryName} padded isLoading={isLoading}>
      <FlatList
        data={data?.pages.flatMap(page => page.data) ?? []}
        keyExtractor={item => String(item._id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        onEndReached={() => {
          if (hasNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={isFetchingNextPage ? <ActivityIndicator /> : <></>}
      />
    </Screen>
  );
}
