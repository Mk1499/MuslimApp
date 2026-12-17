import { AppCard, AppText } from '@/components/ui';
import React from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { MediaStackParamList } from '@/navigation/stacks/mediaStack';
import ScreenNames from '@/navigation/ScreenNames';

import { VideoCategory } from '@/types/media.types';
import { Pressable } from 'react-native';
import useFormatter from '@/hooks/useFormatter';
import StackNames from '@/navigation/StackNames';

export default function CategoryCard({
  category,
}: {
  category: VideoCategory;
}) {
  const { getLocalizedText } = useFormatter();
  const name = getLocalizedText(category.name);

  const { navigate } = useNavigation<NavigationProp<any>>();
  const handlePress = () => {
    const { hasChildren } = category ?? {};
    if (!hasChildren) {
      navigate(StackNames.MediaStack, {
        screen: ScreenNames.CategoryVideos,
        params: {
          categoryId: category._id,
          categoryName: name,
        },
      });
    } else {
      navigate(StackNames.MediaStack, {
        screen: ScreenNames.SubCategories,
        params: {
          categoryId: category._id,
          categoryName: name,
        },
      });
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <AppCard>
        <AppText>{name}</AppText>
      </AppCard>
    </Pressable>
  );
}
