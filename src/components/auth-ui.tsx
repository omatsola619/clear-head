import { useState } from 'react';
import {
  Platform,
  Pressable,
  type PressableProps,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { BrandMark, EyeIcon, LockIcon } from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';

export function BrandHeader() {
  const theme = useTheme();
  return (
    <View style={styles.brandIntro}>
      <View style={styles.brandRow}>
        <BrandMark size={36} />
        <Text style={[styles.brandName, { color: theme.textStrong }]}>JobTrack</Text>
      </View>
      <View style={styles.intro}>
        <Text style={[styles.introTitle, { color: theme.textStrong }]}>
          Keep your job search organized.
        </Text>
        <Text style={[styles.introSubtitle, { color: theme.textMuted }]}>
          Track every application, update its status, and keep interview details in one place.
        </Text>
      </View>
    </View>
  );
}

export function PrivacyNote() {
  const theme = useTheme();
  return (
    <View style={styles.privacy}>
      <LockIcon size={14} color={theme.textMuted} />
      <Text style={[styles.privacyText, { color: theme.textMuted }]}>
        Your applications are private to your account.
      </Text>
    </View>
  );
}

type AuthFieldProps = {
  label: string;
  password?: boolean;
  helper?: string;
} & TextInputProps;

export function AuthField({ label, password, helper, style, ...inputProps }: AuthFieldProps) {
  const theme = useTheme();
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: theme.textStrong }]}>{label}</Text>
      <View
        style={[
          styles.inputWrap,
          {
            backgroundColor: theme.card,
            borderColor: theme.cardBorder,
            paddingRight: password ? 0 : 14,
          },
        ]}>
        <TextInput
          placeholderTextColor={theme.textMuted}
          secureTextEntry={password ? hidden : false}
          style={[styles.input, { color: theme.textStrong }, style]}
          {...inputProps}
        />
        {password ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden((v) => !v)}
            style={styles.showPassword}>
            <EyeIcon size={18} color={theme.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {helper ? <Text style={[styles.helper, { color: theme.textMuted }]}>{helper}</Text> : null}
    </View>
  );
}

export function PrimaryButton({ label, style, disabled, ...rest }: { label: string } & PressableProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={(state) => [
        styles.primaryButton,
        { backgroundColor: theme.primary, opacity: state.pressed || disabled ? 0.6 : 1 },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <Text style={styles.primaryLabel}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, style, ...rest }: { label: string } & PressableProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      style={(state) => [
        styles.secondaryButton,
        { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: state.pressed ? 0.9 : 1 },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <Text style={[styles.secondaryLabel, { color: theme.textStrong }]}>{label}</Text>
    </Pressable>
  );
}

export const cardShadow = Platform.select({
  ios: {
    shadowColor: '#172033',
    shadowOpacity: 0.03,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
  },
  android: { elevation: 1 },
  default: { boxShadow: '0px 8px 24px rgba(23, 32, 51, 0.03)' },
}) as object;

const styles = StyleSheet.create({
  brandIntro: {
    gap: 20,
    alignItems: 'center',
    width: '100%',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '400',
    letterSpacing: -0.7,
  },
  intro: {
    gap: 12,
    alignItems: 'center',
    width: '100%',
  },
  introTitle: {
    fontSize: 28,
    fontWeight: '400',
    lineHeight: 35,
    letterSpacing: -0.8,
    textAlign: 'center',
  },
  introSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
    textAlign: 'center',
  },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    width: '100%',
  },
  privacyText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
  },
  field: {
    gap: 8,
    width: '100%',
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 17.5,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 14,
  },
  input: {
    flex: 1,
    fontSize: 14,
    padding: 0,
    height: '100%',
  },
  showPassword: {
    width: 44,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helper: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18.2,
  },
  primaryButton: {
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
