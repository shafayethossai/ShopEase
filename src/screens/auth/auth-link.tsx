import { Link, type LinkProps } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';

interface AuthLinkProps {
  href: LinkProps['href'];
  title: string;
  /** Plain text shown before the link title. */
  prompt?: string;
  /** Goes back to the screen if it is already open, instead of opening it again. */
  dismissTo?: boolean;
}

export function AuthLink({ href, title, prompt, dismissTo }: AuthLinkProps) {
  return (
    <Link href={href} dismissTo={dismissTo} asChild>
      <Pressable style={styles.link}>
        <ThemedText type="small" themeColor="textSecondary">
          {prompt ? `${prompt} ` : ''}
          <ThemedText type="smallBold" themeColor="primary">
            {title}
          </ThemedText>
        </ThemedText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
