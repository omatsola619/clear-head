import type { ChangeEvent } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type DateTimeFieldProps = {
  label: string;
  optional?: boolean;
  mode: 'date' | 'time';
  value: string;
  onChange: (iso: string) => void;
  placeholder: string;
};

export function DateTimeField({ label, optional, mode, value, onChange }: DateTimeFieldProps) {
  const theme = useTheme();

  const inputValue = mode === 'date' ? value.slice(0, 10) : value.slice(0, 5);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    if (!next) {
      onChange('');
      return;
    }
    onChange(mode === 'date' ? next : `${next}:00`);
  };

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.textStrong }]}>
        {label}
        {optional ? <Text style={{ color: theme.textMuted }}> (optional)</Text> : null}
      </Text>
      <input
        type={mode}
        value={inputValue}
        onChange={handleChange}
        style={{
          height: 48,
          width: '100%',
          boxSizing: 'border-box',
          border: `1px solid ${theme.cardBorder}`,
          borderRadius: 10,
          padding: '0 14px',
          fontSize: 16,
          color: theme.textStrong,
          backgroundColor: theme.card,
          outline: 'none',
        }}
      />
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
});
