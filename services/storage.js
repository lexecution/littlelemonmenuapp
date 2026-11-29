import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'onboardingCompleted';
const PROFILE_KEY = 'profile';

export const defaultNotifications = {
  orderStatuses: true,
  passwordChanges: true,
  specialOffers: true,
  newsletter: true,
};

export const emptyProfile = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  avatar: null,
  notifications: defaultNotifications,
};

const normalizeProfile = (stored) => ({
  ...emptyProfile,
  ...stored,
  notifications: { ...defaultNotifications, ...stored.notifications },
});

export async function loadSession() {
  try {
    const [[, completed], [, profile]] = await AsyncStorage.multiGet([ONBOARDING_KEY, PROFILE_KEY]);
    return {
      isOnboardingCompleted: completed === 'true',
      profile: profile ? normalizeProfile(JSON.parse(profile)) : emptyProfile,
    };
  } catch {
    return { isOnboardingCompleted: false, profile: emptyProfile };
  }
}

export async function saveProfile(profile) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export async function completeOnboarding(profile) {
  await AsyncStorage.multiSet([
    [ONBOARDING_KEY, 'true'],
    [PROFILE_KEY, JSON.stringify(profile)],
  ]);
}

export async function clearSession() {
  await AsyncStorage.clear();
}
