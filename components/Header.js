import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from './Avatar';
import { useAuth } from '../context/AuthContext';
import { colors, scale } from '../theme';

const logo = require('../assets/images/logo.png');

export default function Header({ onBackPress, onAvatarPress, showAvatar = false }) {
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();

  return (
    <View style={[styles.container, { paddingTop: insets.top + scale(12) }]}>
      <View style={styles.side}>
        {onBackPress && (
          <Pressable
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={scale(22)} color={colors.white} />
          </Pressable>
        )}
      </View>
      <Image source={logo} style={styles.logo} resizeMode="contain" accessibilityLabel="Little Lemon" />
      <View style={[styles.side, styles.sideEnd]}>
        {showAvatar && (
          <Pressable
            onPress={onAvatarPress}
            disabled={!onAvatarPress}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
            <Avatar
              uri={profile.avatar}
              firstName={profile.firstName}
              lastName={profile.lastName}
              size={scale(50)}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(17),
    paddingBottom: scale(12),
    backgroundColor: colors.white,
  },
  side: {
    width: scale(50),
  },
  sideEnd: {
    alignItems: 'flex-end',
  },
  logo: {
    width: scale(150),
    height: scale(32),
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: colors.primary1,
  },
});
