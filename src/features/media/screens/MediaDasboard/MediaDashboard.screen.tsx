import { FlatList, RefreshControl, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppText, Screen } from '@/components/ui';
import useMediaData from '@/api/queries/useMediaData';
import VideoCard from '../../components/VideoCard/VideoCard.comp';
import { Carousel } from 'react-native-reanimated-carousel';
import { useTheme } from '@/theme';
import makeStyles from './styles';
import SpeakerCard from '../../components/SpeakerCard/SpeakerCard.comp';
import ScreenNames from '@/navigation/ScreenNames';
import StackNames from '@/navigation/StackNames';
import { RootStackParamList } from '@/navigation/types';
import SearchInput from '@/components/common/SearchInput/SearchInput.comp';
import { useAppStore } from '@/store/useAppStore';
import NetworkFail from '@/components/common/NetworkFail/NetworkFail.comp';
import { useMediaLibraryStore } from '@/store/useMediaLibraryStore';

export default function MediaDashboardScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { t } = useTranslation();
  const { useMediaDashboardQueries } = useMediaData();
  const { navigate } =
    useNavigation<NavigationProp<RootStackParamList, StackNames.MediaStack>>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const { isInternetConnected } = useAppStore();
  const history = useMediaLibraryStore(state => state.history);
  const latestWatched = Object.values(history).sort((a, b) => b.lastPlayedAt - a.lastPlayedAt)[0];

  const { data, isError, isLoading, refetch, isRefetching } =
    useMediaDashboardQueries();
  const { latestVideos, featuredVideos, mostViewedVideos, featuredSpeakers } =
    data ?? {};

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
  ) {
    return (
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <AppText variant="subtitle" style={styles.sectionTitle}>
            {title}
          </AppText>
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

  const localMediaSections = (
    <>
      {latestWatched && (
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <AppText variant="subtitle" style={styles.sectionTitle}>{t('media.continueWatching')}</AppText>
          </View>
          <View style={styles.cardCont}>
            <VideoCard video={latestWatched.video} />
            <View style={{ height: 5, backgroundColor: theme.card.border, borderRadius: 3, marginTop: 8, overflow: 'hidden' }}>
              <View style={{ width: `${Math.min(100, Math.round((latestWatched.currentTime / Math.max(latestWatched.duration, 1)) * 100))}%`, height: '100%', backgroundColor: theme.text.brand }} />
            </View>
            <AppText variant="caption" style={{ color: theme.text.muted, marginTop: 4 }}>
              {t('media.watchedProgress', { percent: Math.min(100, Math.round((latestWatched.currentTime / Math.max(latestWatched.duration, 1)) * 100)) })}
            </AppText>
          </View>
        </View>
      )}
      <View style={[styles.section, { marginHorizontal: 16 }]}>
        <AppText variant="caption" style={styles.clickableText} onPress={() => navigate(StackNames.MediaStack, { screen: ScreenNames.FavoriteVideos })}>
          {t('media.viewFavorites')}
        </AppText>
      </View>
    </>
  );

  if (!isInternetConnected) {
    return (
      <Screen scroll withBottomSafeArea={false}>
        <NetworkFail message={t('appMessages.netReqMedia')} />
        {localMediaSections}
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
      <AppText variant="title" style={styles.screenTitle}>
        {t('media.title')}
      </AppText>
      <SearchInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={t('media.searchPlaceholder')}
        onClear={() => setSearchQuery('')}
        onSubmitEditing={submitSearch}
        containerStyle={styles.searchBar}
        returnKeyType="search"
      />
      {localMediaSections}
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

      {latestVideos?.data &&
        latestVideos.data.length > 0 &&
        renderVideosSection(
          t('media.latestVideos'),
          latestVideos.data,
          showLatestVideos,
        )}

      {mostViewedVideos?.data &&
        mostViewedVideos.data.length > 0 &&
        renderVideosSection(
          t('media.mostViewedVideos'),
          mostViewedVideos.data,
          showMostViewedVideos,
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
