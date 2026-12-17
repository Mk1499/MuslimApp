import {
  View,
  Text,
  FlatList,
  ListRenderItem,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import makeStyles from './styles';
import { Screen } from '@/components/ui';
import { DivineName } from '@/types/asmaa';
import { VideoCategory } from '@/types/media.types';
import CategoryCard from '../../components/CategoryCard/CategoryCard.comp';
import useMediaData from '@/api/queries/useMediaData';

export default function AllCategoriesScreen() {
  const { t } = useTranslation();
  const styles = makeStyles();
  const { useAllCategriesQuery } = useMediaData();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useAllCategriesQuery();

  const renderItem = useCallback<ListRenderItem<VideoCategory>>(
    ({ item }) => <CategoryCard category={item} />,
    [],
  );

  return (
    <Screen
      isInnerPage
      screenTitle={t('media.allCategories')}
      padded
      isLoading={isLoading}
    >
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
