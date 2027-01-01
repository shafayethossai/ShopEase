import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface TextFieldProps extends Omit<TextInputProps, 'style' | 'secureTextEntry'> {
  label: string;
  error?: string;
  /** Hides the text and adds a Show/Hide button. */
  isPassword?: boolean;
}

export function TextField({ label, error, isPassword = false, ...inputProps }: TextFieldProps) {
  const theme = useTheme();
  const [isHidden, setIsHidden] = useState(isPassword);

  return (
    <View style={styles.field}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <View
        style={[
          styles.inputRow,
          { backgroundColor: theme.background, borderColor: error ? theme.danger : theme.border },
        ]}>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={theme.textSecondary}
          selectionColor={theme.primary}
          {...inputProps}
          secureTextEntry={isHidden}
          style={[styles.input, { color: theme.text }]}
        />
        {isPassword && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Show password' : 'Hide password'}
            onPress={() => setIsHidden((current) => !current)}
            style={styles.toggle}>
            <ThemedText type="smallBold" themeColor="primary">
              {isHidden ? 'Show' : 'Hide'}
            </ThemedText>
          </Pressable>
        )}
      </View>
      {error && (
        <ThemedText type="small" themeColor="danger" accessibilityLiveRegion="polite">
          {error}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: Spacing.one,
  },
  inputRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: Radius.medium,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 50,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  toggle: {
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
  },
});
