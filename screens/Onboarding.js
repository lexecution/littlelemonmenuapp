import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import Hero from '../components/Hero';
import { useAuth } from '../context/AuthContext';
import { colors, fonts, scale } from '../theme';
import { isValidEmail, isValidName } from '../utils/validation';

export default function Onboarding() {
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(null);
  const [touched, setTouched] = useState({ firstName: false, email: false });

  const isNameValid = isValidName(firstName);
  const isEmailValid = isValidEmail(email);

  const handleBlur = (field) => {
    setFocused(null);
    setTouched((current) => ({ ...current, [field]: true }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Hero />
        <View style={styles.form}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            value={firstName}
            onChangeText={setFirstName}
            onFocus={() => setFocused('firstName')}
            onBlur={() => handleBlur('firstName')}
            autoCapitalize="words"
            autoComplete="name-given"
            textContentType="givenName"
            returnKeyType="next"
            accessibilityLabel="Name"
            style={[styles.input, focused === 'firstName' && styles.inputFocused]}
          />
          {touched.firstName && !isNameValid && (
            <Text style={styles.error}>Enter a name using letters only</Text>
          )}
          <Text style={[styles.label, styles.secondLabel]}>Email *</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocused('email')}
            onBlur={() => handleBlur('email')}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            textContentType="emailAddress"
            accessibilityLabel="Email"
            style={[styles.input, focused === 'email' && styles.inputFocused]}
          />
          {touched.email && !isEmailValid && <Text style={styles.error}>Enter a valid email address</Text>}
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + scale(16) }]}>
        <Button
          title="Next"
          variant="yellow"
          disabled={!isNameValid || !isEmailValid}
          onPress={() => completeOnboarding(firstName.trim(), email.trim())}
          style={styles.nextButton}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flexGrow: 1,
  },
  form: {
    paddingHorizontal: scale(17),
    paddingTop: scale(22),
  },
  label: {
    marginBottom: scale(6),
    color: '#9A9A9A',
    fontFamily: fonts.bold,
    fontSize: scale(24),
  },
  secondLabel: {
    marginTop: scale(24),
  },
  input: {
    height: scale(52),
    paddingHorizontal: scale(14),
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: scale(8),
    color: colors.highlight2,
    fontFamily: fonts.regular,
    fontSize: scale(22),
  },
  inputFocused: {
    borderColor: colors.primary1,
  },
  error: {
    marginTop: scale(6),
    color: colors.error,
    fontFamily: fonts.medium,
    fontSize: scale(14),
  },
  footer: {
    alignItems: 'flex-end',
    paddingTop: scale(16),
    paddingHorizontal: scale(17),
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.white,
  },
  nextButton: {
    minWidth: scale(120),
  },
});
