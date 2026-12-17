import { FlatList, Pressable, RefreshControl, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppIcon, AppText, Screen } from '@/components/ui';
import useMediaData from '@/api/queries/useMediaData';
import VideoCard from '../../components/VideoCard/VideoCard.comp';
import { Carousel } from 'react-native-reanimated-carousel';
import { spacing, useTheme } from '@/theme';
import makeStyles from './styles';
import SpeakerCard from '../../components/SpeakerCard/SpeakerCard.comp';
import ScreenNames from '@/navigation/ScreenNames';
import StackNames from '@/navigation/StackNames';
import { RootStackParamList } from '@/navigation/types';
import SearchInput from '@/components/common/SearchInput/SearchInput.comp';
import { useAppStore } from '@/store/useAppStore';
import NetworkFail from '@/components/common/NetworkFail/NetworkFail.comp';
import { useMediaLibraryStore } from '@/store/useMediaLibraryStore';
import CategoryCard from '../../components/CategoryCard/CategoryCard.comp';

export default function MediaDashboardScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { t } = useTranslation();
  const { useMediaDashboardQueries, useAllCategriesQuery } = useMediaData();
  const { navigate } =
    useNavigation<NavigationProp<RootStackParamList, StackNames.MediaStack>>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const { isInternetConnected } = useAppStore();
  const history = useMediaLibraryStore(state => state.history);
  const latestWatched = Object.values(history).sort(
    (a, b) => b.lastPlayedAt - a.lastPlayedAt,
  )[0];

  const { data, isError, isLoading, refetch, isRefetching } =
    useMediaDashboardQueries();
  const {
    latestVideos,
    featuredVideos,
    mostViewedVideos,
    featuredSpeakers,
    latestCategories,
  } = data ?? {};

  const submitSearch = () => {
    const query = searchQuery.trim();
    if (!query) return;

    navigate(StackNames.MediaStack, {
      screen: ScreenNames.MediaSearchResults,
      params: { query },
    });
  };

  function showLatestVideos() {
    navigate(StackNames.MediaStack, {
      screen: ScreenNames.LatestVideos,
    });
  }

  function showMostViewedVideos() {
    navigate(StackNames.MediaStack, {
      screen: ScreenNames.TopVideos,
    });
  }

  function renderVideosSection(
    title: string,
    data: any[],
    handleShowAll: () => void,
    iconName: string,
  ) {
    return (
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View style={styles.sectionTileCont}>
            <AppIcon
              name={iconName}
              size={spacing.xl}
              color={theme.text.highlight}
              as="Feather"
            />
            <AppText variant="subtitle" style={styles.sectionTitle}>
              {title}
            </AppText>
          </View>
          <AppText
            variant="caption"
            style={styles.clickableText}
            onPress={handleShowAll}
          >
            {t('common.seeAll')}
          </AppText>
        </View>
        <FlatList
          data={data}
          keyExtractor={item => item._id}
          renderItem={({ item: video }) => (
            <View style={styles.cardCont}>
              <VideoCard video={video} />
            </View>
          )}
          horizontal
          style={styles.listCont}
        />
      </View>
    );
  }

  const renderRightItem = (
    <Pressable
      onPress={() => {
        navigate(StackNames.MediaStack, {
          screen: ScreenNames.FavoriteVideos,
        });
      }}
    >
      <AppIcon name="heart" color={theme.text.primary} size={spacing.xxl} />
    </Pressable>
  );

  const renderLeftItem = (
    <Pressable
      onPress={() => {
        navigate(StackNames.MediaStack, {
          screen: ScreenNames.VideosHistory,
        });
      }}
    >
      <AppIcon
        name="history"
        color={theme.text.primary}
        size={spacing.xxl}
        as="MaterialIcons"
      />
    </Pressable>
  );

  const renderSpeakersList = (
    <View style={styles.section}>
      <View style={styles.sectionHead}>
        <AppText variant="subtitle" style={styles.sectionTitle}>
          {t('media.featuredSpeakers')}
        </AppText>
        <AppText
          variant="caption"
          style={styles.clickableText}
          onPress={() => {
            navigate(StackNames.MediaStack, {
              screen: ScreenNames.AllSpeakers,
            });
          }}
        >
          {t('common.seeAll')}
        </AppText>
      </View>

      <FlatList
        data={featuredSpeakers?.data}
        keyExtractor={speaker => speaker._id}
        renderItem={({ item: speaker }) => (
          <View style={styles.speakerCardCont}>
            <SpeakerCard speaker={speaker} />
          </View>
        )}
        horizontal
        style={styles.listCont}
      />
    </View>
  );

  const renderCategories = (
    <View style={styles.section}>
      <View style={styles.sectionHead}>
        <View style={styles.sectionTileCont}>
          <AppIcon
            name={'folder-video'}
            size={spacing.xl}
            color={theme.text.highlight}
            as="Entypo"
          />
          <AppText variant="subtitle" style={styles.sectionTitle}>
            {t('media.categories')}
          </AppText>
        </View>
        <AppText
          variant="caption"
          style={styles.clickableText}
          onPress={() => {
            navigate(StackNames.MediaStack, {
              screen: ScreenNames.AllCategories,
            });
          }}
        >
          {t('common.seeAll')}
        </AppText>
      </View>

      <FlatList
        contentContainerStyle={styles.catsList}
        data={latestCategories?.data}
        keyExtractor={category => category._id}
        renderItem={({ item: category }) => (
          <View style={styles.categoryCardCont}>
            <CategoryCard category={category} />
          </View>
        )}
        horizontal
        style={styles.listCont}
      />
    </View>
  );

  if (!isInternetConnected) {
    return (
      <Screen scroll withBottomSafeArea={false}>
        <NetworkFail message={t('appMessages.netReqMedia')} />
      </Screen>
    );
  }

  return (
    <Screen
      scroll
      isLoading={isLoading}
      withBottomSafeArea={false}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          colors={[theme.background.brand]}
          onRefresh={() => {
            refetch();
          }}
        />
      }
    >
      <View style={styles.headerCont}>
        {renderRightItem}
        <AppText variant="title" style={styles.screenTitle}>
          {t('media.title')}
        </AppText>
        {renderLeftItem}
      </View>
      <SearchInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={t('media.searchPlaceholder')}
        onClear={() => setSearchQuery('')}
        onSubmitEditing={submitSearch}
        containerStyle={styles.searchBar}
        returnKeyType="search"
      />
      {featuredVideos?.data && featuredVideos.data.length > 0 && (
        <Carousel
          style={styles.featuredContainer}
          data={featuredVideos.data}
          renderItem={({ item }) => <VideoCard video={item} />}
          autoplay
          loop
          keyExtractor={item => 'featured_video_' + item?._id}
          layout={{
            type: 'parallax',
          }}
        />
      )}

      {renderSpeakersList}

      {latestVideos?.data &&
        latestVideos.data.length > 0 &&
        renderVideosSection(
          t('media.latestVideos'),
          latestVideos.data,
          showLatestVideos,
          'video',
        )}

      {renderCategories}

      {mostViewedVideos?.data &&
        mostViewedVideos.data.length > 0 &&
        renderVideosSection(
          t('media.mostViewedVideos'),
          mostViewedVideos.data,
          showMostViewedVideos,
          'trending-up',
        )}

      {isError && <AppText>Error loading latest videos</AppText>}

      <View style={styles.noteCont}>
        <AppText style={styles.noteText} numberOfLines={3} adjustsFontSizeToFit>
          {t('media.disclaimer')}
        </AppText>
      </View>
    </Screen>
  );
}
