import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { CalendarIcon, CheckIcon, ChevronDown, ClockIcon } from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';

function FieldLabel({ label, optional }: { label: string; optional?: boolean }) {
  const theme = useTheme();
  return (
    <Text style={[styles.label, { color: theme.textStrong }]}>
      {label}
      {optional ? <Text style={{ color: theme.textMuted }}> (optional)</Text> : null}
    </Text>
  );
}

type TextFieldProps = {
  label: string;
  optional?: boolean;
  multiline?: boolean;
} & TextInputProps;

export function TextField({ label, optional, multiline, style, ...inputProps }: TextFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <FieldLabel label={label} optional={optional} />
      <View
        style={[
          multiline ? styles.textAreaWrap : styles.inputWrap,
          { backgroundColor: theme.card, borderColor: focused ? theme.primary : theme.cardBorder },
        ]}>
        <TextInput
          placeholderTextColor={theme.textMuted}
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, multiline && styles.textArea, { color: theme.textStrong }, style]}
          {...inputProps}
        />
      </View>
    </View>
  );
}

export function DateLikeField({
  label,
  optional,
  icon,
  ...inputProps
}: { label: string; optional?: boolean; icon: 'calendar' | 'clock' } & TextInputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <FieldLabel label={label} optional={optional} />
      <View
        style={[
          styles.inputWrap,
          styles.rowInput,
          { backgroundColor: theme.card, borderColor: focused ? theme.primary : theme.cardBorder },
        ]}>
        <TextInput
          placeholderTextColor={theme.textMuted}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, styles.rowInputText, { color: theme.textStrong }]}
          {...inputProps}
        />
        {icon === 'calendar' ? (
          <CalendarIcon size={18} color={theme.textMuted} />
        ) : (
          <ClockIcon size={18} color={theme.textMuted} />
        )}
      </View>
    </View>
  );
}

export function SelectField({
  label,
  optional,
  value,
  placeholder,
  options,
  onSelect,
}: {
  label: string;
  optional?: boolean;
  value?: string;
  placeholder?: string;
  options: readonly string[];
  onSelect: (value: string) => void;
}) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const displayValue = value || placeholder || 'Select';

  return (
    <View style={styles.field}>
      <FieldLabel label={label} optional={optional} />
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen((v) => !v)}
        style={[
          styles.inputWrap,
          styles.rowInput,
          { backgroundColor: theme.card, borderColor: open ? theme.primary : theme.cardBorder },
        ]}>
        <Text style={[styles.input, styles.rowInputText, { color: value ? theme.textStrong : theme.textMuted }]}>
          {displayValue}
        </Text>
        <ChevronDown size={18} color={theme.textMuted} />
      </Pressable>

      {open ? (
        <View style={[styles.options, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          {options.map((option) => {
            const selected = option === value;
            return (
              <Pressable
                key={option}
                accessibilityRole="button"
                onPress={() => {
                  onSelect(option);
                  setOpen(false);
                }}
                style={[styles.option, selected && { backgroundColor: theme.primarySoft }]}>
                <Text
                  style={[
                    styles.optionText,
                    { color: selected ? theme.primary : theme.textStrong, fontWeight: selected ? '600' : '400' },
                  ]}>
                  {option}
                </Text>
                {selected ? <CheckIcon size={18} color={theme.primary} /> : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  inputWrap: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  rowInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textAreaWrap: {
    minHeight: 108,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  input: {
    fontSize: 16,
    lineHeight: 22,
    padding: 0,
  },
  rowInputText: {
    flex: 1,
  },
  textArea: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  options: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 4,
    width: '100%',
  },
  option: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  optionText: {
    fontSize: 16,
  },
});
