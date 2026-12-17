import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export default () =>
  StyleSheet.create({
    list: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 16,
    },
  });
