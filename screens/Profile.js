import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaskedTextInput } from 'react-native-mask-text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Checkbox from '../components/Checkbox';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { persistAvatar } from '../services/avatar';
import { colors, fonts, scale } from '../theme';
import { isValidEmail, isValidName, isValidPhone } from '../utils/validation';

const NOTIFICATIONS = [
  { key: 'orderStatuses', label: 'Order statuses' },
  { key: 'passwordChanges', label: 'Password changes' },
  { key: 'specialOffers', label: 'Special offers' },
  { key: 'newsletter', label: 'Newsletter' },
];

export default function Profile({ navigation }) {
  const insets = useSafeAreaInsets();
  const { profile, updateProfile, logout } = useAuth();
  const [form, setForm] = useState(profile);

  const errors = {
    firstName: isValidName(form.firstName) ? '' : 'Enter a first name using letters only',
    lastName: form.lastName.trim() === '' || isValidName(form.lastName) ? '' : 'Enter a last name using letters only',
    email: isValidEmail(form.email) ? '' : 'Enter a valid email address',
    phone: form.phone === '' || isValidPhone(form.phone) ? '' : 'Enter a valid US phone number',
  };
  const isValid = Object.values(errors).every((message) => message === '');

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const toggleNotification = (key) => {
    setForm((current) => ({
      ...current,
      notifications: { ...current.notifications, [key]: !current.notifications[key] },
    }));
  };

  const pickAvatar = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setField('avatar', result.assets[0].uri);
    }
  };

  const save = async () => {
    const avatar = form.avatar && form.avatar !== profile.avatar ? await persistAvatar(form.avatar) : form.avatar;
    const updated = {
      ...form,
      avatar,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    };
    await updateProfile(updated);
    setForm(updated);
    Alert.alert('Changes saved', 'Your profile has been updated.');
  };

  const renderField = (key, label, inputProps) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {key === 'phone' ? (
        <MaskedTextInput
          mask="(999) 999-9999"
          value={form.phone}
          onChangeText={(text) => setField('phone', text)}
          accessibilityLabel={label}
          style={[styles.input, errors.phone !== '' && styles.inputError]}
          {...inputProps}
        />
      ) : (
        <TextInput
          value={form[key]}
          onChangeText={(text) => setField(key, text)}
          accessibilityLabel={label}
          style={[styles.input, errors[key] !== '' && styles.inputError]}
          {...inputProps}
        />
      )}
      {errors[key] !== '' && <Text style={styles.error}>{errors[key]}</Text>}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header showAvatar onBackPress={() => navigation.goBack()} />
      <ScrollView
        style={styles.card}
        contentContainerStyle={[styles.cardContent, { paddingBottom: insets.bottom + scale(28) }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Personal information</Text>
        <Text style={styles.avatarLabel}>Avatar</Text>
        <View style={styles.avatarRow}>
          <Avatar uri={form.avatar} firstName={form.firstName} lastName={form.lastName} size={scale(82)} />
          <Button title="Change" onPress={pickAvatar} style={styles.changeButton} />
          <Button
            title="Remove"
            variant="outline"
            onPress={() => setField('avatar', null)}
            disabled={!form.avatar}
            style={styles.removeButton}
          />
        </View>
        {renderField('firstName', 'First name', {
          autoCapitalize: 'words',
          autoComplete: 'name-given',
          textContentType: 'givenName',
        })}
        {renderField('lastName', 'Last name', {
          autoCapitalize: 'words',
          autoComplete: 'name-family',
          textContentType: 'familyName',
        })}
        {renderField('email', 'Email', {
          keyboardType: 'email-address',
          autoCapitalize: 'none',
          autoComplete: 'email',
          autoCorrect: false,
          textContentType: 'emailAddress',
        })}
        {renderField('phone', 'Phone number', {
          keyboardType: 'phone-pad',
          autoComplete: 'tel',
          textContentType: 'telephoneNumber',
          placeholder: '(555) 555-5555',
          placeholderTextColor: colors.muted,
        })}
        <Text style={[styles.title, styles.notificationsTitle]}>Email notifications</Text>
        {NOTIFICATIONS.map(({ key, label }) => (
          <Checkbox
            key={key}
            label={label}
            checked={form.notifications[key]}
            onToggle={() => toggleNotification(key)}
          />
        ))}
        <Button title="Log out" variant="yellow" onPress={logout} style={styles.logoutButton} />
        <View style={styles.actions}>
          <Button title="Discard changes" variant="outline" onPress={() => setForm(profile)} />
          <Button title="Save changes" onPress={save} disabled={!isValid} style={styles.saveButton} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.divider,
    borderTopLeftRadius: scale(18),
    borderTopRightRadius: scale(18),
    backgroundColor: colors.white,
  },
  cardContent: {
    paddingHorizontal: scale(19),
    paddingTop: scale(26),
  },
  title: {
    color: colors.highlight2,
    fontFamily: fonts.bold,
    fontSize: scale(20),
  },
  avatarLabel: {
    marginTop: scale(16),
    marginBottom: scale(8),
    color: colors.muted,
    fontFamily: fonts.medium,
    fontSize: scale(12),
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(22),
  },
  changeButton: {
    marginLeft: scale(21),
  },
  removeButton: {
    marginLeft: scale(22),
    borderRadius: scale(4),
  },
  field: {
    marginBottom: scale(24),
  },
  label: {
    marginBottom: scale(8),
    color: colors.highlight2,
    fontFamily: fonts.bold,
    fontSize: scale(13),
  },
  input: {
    height: scale(44),
    paddingHorizontal: scale(12),
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: scale(9),
    color: colors.highlight2,
    fontFamily: fonts.regular,
    fontSize: scale(15),
  },
  inputError: {
    borderColor: colors.error,
  },
  error: {
    marginTop: scale(6),
    color: colors.error,
    fontFamily: fonts.medium,
    fontSize: scale(13),
  },
  notificationsTitle: {
    marginTop: scale(4),
    marginBottom: scale(20),
  },
  logoutButton: {
    marginTop: scale(8),
    height: scale(46),
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: scale(32),
    columnGap: scale(28),
  },
  saveButton: {
    shadowColor: colors.primary1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
});
