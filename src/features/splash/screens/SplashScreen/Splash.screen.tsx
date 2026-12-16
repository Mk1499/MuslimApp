import {
  AppBottomSheet,
  AppBottomSheetRef,
  AppText,
  AppTouchable,
} from '@/components/ui';
import useLocation from '@/hooks/useLocation';
import { useAppStore } from '@/store/useAppStore';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import { SplashAnimation } from '@/assets/animations';
import moment from 'moment';
import 'moment/locale/ar';
import { isRTL } from '@/utils/constants';
import { getPrayerTimes } from '@/api/prayerTimes';
import { fontFamily } from '@/theme';

export default function SplashScreen() {
  const { getCurrentLocation } = useLocation();
  const { userLocation, userAddress, setPrayerTimes } = useAppStore();
  const { reset } = useNavigation();

  function navToHome() {
    reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  }

  async function initApp() {
    moment.locale(isRTL ? 'ar' : 'en');

    if (!userLocation) {
      getCurrentLocation()
        .then(() => {})
        .catch(error => {
          console.error('Error getting current location:', error);
        })
        .finally(() => {
          navToHome();
        });
    } else {
      const prayerTimesData = await getPrayerTimes(
        {
          latitude: userLocation?.latitude,
          longitude: userLocation?.longitude,
        },
        userAddress as string,
      );
      setPrayerTimes(prayerTimesData?.prayerTimes);
      navToHome();
    }
  }

  return (
    <View style={styles.container}>
      <LottieView
        source={SplashAnimation}
        autoPlay
        style={styles.animation}
        loop={false}
        onAnimationFinish={() => {
          initApp();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
  },
  bottomSheetContent: {
    padding: 20,
  },
  bottomSheetImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  sheetDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonsCont: {
    gap: 20,
    padding: 20,
    paddingBottom: 40,
  },
  btnText: {
    fontSize: 16,
    fontFamily: fontFamily.semiBold,
  },
});
