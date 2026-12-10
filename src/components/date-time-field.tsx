import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { CalendarIcon, ClockIcon } from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';
import { dateToIso, formatDate, formatTime, isoToDate, isoToTimeDate, timeToIso } from '@/lib/dates';

export type DateTimeFieldProps = {
  label: string;
  optional?: boolean;
  mode: 'date' | 'time';
  value: string;
  onChange: (iso: string) => void;
  placeholder: string;
};

export function DateTimeField({ label, optional, mode, value, onChange, placeholder }: DateTimeFieldProps) {
  const theme = useTheme();
  const [iosVisible, setIosVisible] = useState(false);
  const [temp, setTemp] = useState<Date>(new Date());

  const current = (mode === 'date' ? isoToDate(value) : isoToTimeDate(value)) ?? new Date();
  const display = value ? (mode === 'date' ? formatDate(value) : formatTime(value)) : '';
  const commit = (d: Date) => onChange(mode === 'date' ? dateToIso(d) : timeToIso(d));

  const open = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: current,
        mode,
        is24Hour: false,
        onChange: (event, selected) => {
          if (event.type === 'set' && selected) commit(selected);
        },
      });
    } else {
      setTemp(current);
      setIosVisible(true);
    }
  };

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.textStrong }]}>
        {label}
        {optional ? <Text style={{ color: theme.textMuted }}> (optional)</Text> : null}
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={open}
        style={[styles.input, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <Text style={[styles.value, { color: display ? theme.textStrong : theme.textMuted }]}>
          {display || placeholder}
        </Text>
        {mode === 'date' ? (
          <CalendarIcon size={18} color={theme.textMuted} />
        ) : (
          <ClockIcon size={18} color={theme.textMuted} />
        )}
      </Pressable>

      {Platform.OS === 'ios' ? (
        <Modal transparent visible={iosVisible} animationType="fade" onRequestClose={() => setIosVisible(false)}>
          <Pressable style={styles.scrim} onPress={() => setIosVisible(false)}>
            <Pressable
              style={[styles.sheet, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <DateTimePicker
                value={temp}
                mode={mode}
                display="spinner"
                onChange={(_event, selected) => {
                  if (selected) setTemp(selected);
                }}
                themeVariant="light"
              />
              <View style={styles.sheetActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setIosVisible(false)}
                  style={({ pressed }) => [
                    styles.sheetButton,
                    { borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
                  ]}>
                  <Text style={[styles.sheetButtonText, { color: theme.textStrong }]}>Cancel</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    commit(temp);
                    setIosVisible(false);
                  }}
                  style={({ pressed }) => [
                    styles.sheetButton,
                    { backgroundColor: theme.primary, borderColor: theme.primary, opacity: pressed ? 0.9 : 1 },
                  ]}>
                  <Text style={[styles.sheetButtonText, { color: '#ffffff' }]}>Done</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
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
  input: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  value: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(23, 32, 51, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  sheetActions: {
    flexDirection: 'row',
    gap: 12,
  },
  sheetButton: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
