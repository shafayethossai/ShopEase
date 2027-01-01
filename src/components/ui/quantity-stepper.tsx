import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon } from './icon';

interface QuantityStepperProps {
  label: string;
  quantity: number;
  onChange: (quantity: number) => void;
  disabled?: boolean;
}

export function QuantityStepper({ label, quantity, onChange, disabled }: QuantityStepperProps) {
  const theme = useTheme();

  return (
    <View style={[styles.row, { borderColor: theme.border }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={quantity === 1 ? `Remove ${label}` : `Decrease quantity of ${label}`}
        disabled={disabled}
        onPress={() => onChange(quantity - 1)}
        style={styles.button}>
        <Icon name="minus" size={18} />
      </Pressable>
      <ThemedText type="smallBold" style={styles.quantity}>
        {quantity}
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Increase quantity of ${label}`}
        disabled={disabled}
        onPress={() => onChange(quantity + 1)}
        style={styles.button}>
        <Icon name="plus" size={18} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radius.small,
  },
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    minWidth: Spacing.four,
    textAlign: 'center',
  },
});
