import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export type Post = {
  id: string;
  user: string;
  content: string;
  likes: number;
};

type PostCardProps = {
  post: Post;
  onLike: () => void;
  onDislike: () => void;
};

export function PostCard({ post, onLike, onDislike }: PostCardProps) {
  return (
    <ThemedView style={styles.postCard}>
      <View style={styles.header}>
        <ThemedText type="subtitle">{post.user}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {post.likes} curtidas
        </ThemedText>
      </View>

      <ThemedText style={styles.content}>{post.content}</ThemedText>

      <View style={styles.actions}>
        <Pressable
          onPress={onLike}
          style={({ pressed }) => [styles.button, pressed && styles.pressedButton]}>
          <ThemedText type="link">Curtir</ThemedText>
        </Pressable>
        <Pressable
          onPress={onDislike}
          style={({ pressed }) => [styles.button, pressed && styles.pressedButton]}>
          <ThemedText type="link">Descurtir</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  postCard: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.three,
    justifyContent: 'flex-end',
  },
  button: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
  },
  pressedButton: {
    opacity: 0.65,
  },
});
