import {
  ScrollView,
  StyleSheet,
  View,
  Pressable,
  Keyboard,
  type StyleProp,
  type ViewStyle,
  Image,
} from 'react-native';
import LoaderOverlay from '@/components/common/LoaderOverlay/LoaderOverlay.comp';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, spacing } from '../../theme';
import { Header } from './Header';
import { BGPatternImage } from '@/assets/images';

type Edge = 'top' | 'right' | 'bottom' | 'left';

interface ScreenProps {
  children: React.ReactNode;
  padded?: boolean;
  scroll?: boolean;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  topSafeAreaStyle?: StyleProp<ViewStyle>;
  bottomSafeAreaStyle?: StyleProp<ViewStyle>;
  isInnerPage?: boolean;
  screenTitle?: string;
  isLoading?: boolean;
  withBottomSafeArea?: boolean;
  keyboardDismissOnPress?: boolean;
  withBGPattern?: boolean;
  refreshControl?: React.ReactElement<any>;
  stickyHeaderIndices?: number[];
  rightItem?: React.ReactNode;
  leftItem?: React.ReactNode;
}

export function Screen({
  children,
  padded = false,
  scroll = false,
  style,
  contentContainerStyle,
  topSafeAreaStyle,
  isInnerPage = false,
  screenTitle,
  isLoading = false,
  withBottomSafeArea = true,
  keyboardDismissOnPress,
  withBGPattern = true,
  refreshControl,
  stickyHeaderIndices,
  rightItem,
  leftItem,
}: ScreenProps): React.JSX.Element {
  const theme = useTheme();

  const paddings = padded ? styles.padded : null;
  const { top, bottom } = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { backgroundColor: theme.background.primary }]}>
      {withBGPattern && (
        <Image style={styles.bgPattern} source={BGPatternImage} />
      )}
      <View
        style={[
          { height: top, backgroundColor: theme.background.primary },
          topSafeAreaStyle,
        ]}
      />
      {(isInnerPage || screenTitle) && (
        <Header
          showBackButton={isInnerPage}
          title={screenTitle}
          rightItem={rightItem}
          leftItem={leftItem}
        />
      )}
      {scroll ? (
        <ScrollView
          style={[styles.flex, style]}
          contentContainerStyle={[
            paddings,
            styles.scrollContent,
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
          horizontal={false}
          refreshControl={refreshControl}
          stickyHeaderIndices={stickyHeaderIndices}
        >
          {children}
        </ScrollView>
      ) : keyboardDismissOnPress ? (
        <Pressable
          onPress={Keyboard.dismiss}
          style={[styles.flex, paddings, style]}
        >
          {children}
        </Pressable>
      ) : (
        <View style={[styles.flex, paddings, style]}>{children}</View>
      )}
      {withBottomSafeArea && <View style={{ height: bottom }} />}
      {isLoading && <LoaderOverlay />}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  scrollContent: {
    flexGrow: 1,
  },
  bgPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    resizeMode: 'cover',
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
});
