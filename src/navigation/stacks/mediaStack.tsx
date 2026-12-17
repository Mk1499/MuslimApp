import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ScreenNames from '../ScreenNames';
import MediaDashboard from '@/features/media/screens/MediaDasboard/MediaDashboard.screen';
import SpeakerProfile from '@/features/media/screens/SpeakerProfile/SpeakerProfile.screen';
import { VideoSpeaker } from '@/types/media.types';
import VideoDetails from '@/features/media/screens/VideoDetails/VideoDetails.screen';
import AllSpeakers from '@/features/media/screens/AllSpeakers/AllSpeakers.screen';
import { Video } from '@/types/media.types';
import MediaSearchResults from '@/features/media/screens/MediaSearchResults/MediaSearchResults.screen';
import LatestVideos from '@/features/media/screens/LatestVideos/LatestVideos.screen';
import TopVideos from '@/features/media/screens/TopVideos/TopVideos.screen';
import PlaylistDetails from '@/features/media/screens/PlaylistDetails/PlaylistDetails.screen';
import { VideoPlaylist } from '@/types/media.types';
import FavoriteVideos from '@/features/media/screens/FavoriteVideos/FavoriteVideos.screen';
import VideosHistory from '@/features/media/screens/VideosHistory/VideosHistory.screen';
import AllCategoriesScreen from '@/features/media/screens/AllCategories/AllCategories.screen';
import CategoryVideosScreen from '@/features/media/screens/CategoryVideos/CategoryVideos.screen';
import SubCategoriesScreen from '@/features/media/screens/SubCategories/SubCategories.screen';

const Stack = createNativeStackNavigator<MediaStackParamList>();

export default function MediaStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={ScreenNames.MediaDashboard}
        component={MediaDashboard}
      />

      <Stack.Screen
        name={ScreenNames.SpeakerProfile}
        component={SpeakerProfile}
      />
      <Stack.Screen name={ScreenNames.VideoDetails} component={VideoDetails} />
      <Stack.Screen name={ScreenNames.AllSpeakers} component={AllSpeakers} />
      <Stack.Screen
        name={ScreenNames.MediaSearchResults}
        component={MediaSearchResults}
      />
      <Stack.Screen name={ScreenNames.LatestVideos} component={LatestVideos} />
      <Stack.Screen name={ScreenNames.TopVideos} component={TopVideos} />
      <Stack.Screen
        name={ScreenNames.PlaylistDetails}
        component={PlaylistDetails}
      />
      <Stack.Screen
        name={ScreenNames.FavoriteVideos}
        component={FavoriteVideos}
      />
      <Stack.Screen
        name={ScreenNames.VideosHistory}
        component={VideosHistory}
      />
      <Stack.Screen
        name={ScreenNames.AllCategories}
        component={AllCategoriesScreen}
      />

      <Stack.Screen
        name={ScreenNames.CategoryVideos}
        component={CategoryVideosScreen}
      />
      <Stack.Screen
        name={ScreenNames.SubCategories}
        component={SubCategoriesScreen}
      />
    </Stack.Navigator>
  );
}

export type MediaStackParamList = {
  [ScreenNames.MediaDashboard]: undefined;
  [ScreenNames.SpeakerProfile]: {
    speaker?: VideoSpeaker;
  };
  [ScreenNames.VideoDetails]: { video: Video; speakers?: VideoSpeaker[] };
  [ScreenNames.AllSpeakers]: undefined;
  [ScreenNames.MediaSearchResults]: { query: string };
  [ScreenNames.LatestVideos]: undefined;
  [ScreenNames.TopVideos]: undefined;
  [ScreenNames.PlaylistDetails]: {
    playlistId: string;
    playlist: VideoPlaylist;
  };
  [ScreenNames.FavoriteVideos]: undefined;
  [ScreenNames.VideosHistory]: undefined;
  [ScreenNames.AllCategories]: undefined;
  [ScreenNames.CategoryVideos]: { categoryId: string; categoryName?: string };
  [ScreenNames.SubCategories]: { categoryId: string; categoryName?: string };
};
