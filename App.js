import { useEffect, useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { AuthContext } from './context/AuthContext';
import Home from './screens/Home';
import Onboarding from './screens/Onboarding';
import Profile from './screens/Profile';
import Splash from './screens/Splash';
import { clearSession, completeOnboarding, emptyProfile, loadSession, saveProfile } from './services/storage';
import { colors, fontFiles } from './theme';

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  const [state, setState] = useState({
    isLoading: true,
    isOnboardingCompleted: false,
    profile: emptyProfile,
  });

  useEffect(() => {
    loadSession().then((session) => setState({ isLoading: false, ...session }));
  }, []);

  const auth = useMemo(
    () => ({
      profile: state.profile,
      completeOnboarding: async (firstName, email) => {
        const profile = { ...emptyProfile, firstName, email };
        await completeOnboarding(profile);
        setState({ isLoading: false, isOnboardingCompleted: true, profile });
      },
      updateProfile: async (profile) => {
        await saveProfile(profile);
        setState((current) => ({ ...current, profile }));
      },
      logout: async () => {
        await clearSession();
        setState({ isLoading: false, isOnboardingCompleted: false, profile: emptyProfile });
      },
    }),
    [state.profile]
  );

  if (state.isLoading || (!fontsLoaded && !fontError)) {
    return <Splash />;
  }

  return (
    <SafeAreaProvider>
      <AuthContext.Provider value={auth}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.white } }}
          >
            {state.isOnboardingCompleted ? (
              <>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Profile" component={Profile} />
              </>
            ) : (
              <Stack.Screen name="Onboarding" component={Onboarding} />
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </AuthContext.Provider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
