import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PostCard, type Post } from '@/components/post-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const initialPosts: Post[] = [
  {
    id: '1',
    user: 'Ana',
    content: 'Bom dia, pessoal! Hoje vou começar um novo projeto em React Native.',
    likes: 12,
  },
  {
    id: '2',
    user: 'Carlos',
    content: 'Aprendendo a criar uma mini rede social com curtidas e descurtidas.',
    likes: 8,
  },
  {
    id: '3',
    user: 'Mariana',
    content: 'Gostei muito deste exercício! Está ficando cada vez melhor.',
    likes: 20,
  },
];

export default function HomeScreen() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  function handleLike(postId: string) {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post,
      ),
    );
  }

  function handleDislike(postId: string) {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId && post.likes > 0 ? { ...post, likes: post.likes - 1 } : post,
      ),
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Feed Simples
        </ThemedText>

        <ScrollView
          contentContainerStyle={styles.feedContainer}
          showsVerticalScrollIndicator={false}>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={() => handleLike(post.id)}
              onDislike={() => handleDislike(post.id)}
            />
          ))}

          {posts.length === 0 && (
            <View style={styles.emptyState}>
              <ThemedText type="small">Nenhum post disponível.</ThemedText>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.four,
    alignItems: 'stretch',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  title: {
    marginTop: Spacing.four,
    marginBottom: Spacing.three,
    textAlign: 'center',
  },
  feedContainer: {
    gap: Spacing.three,
    paddingBottom: Spacing.six,
  },
  emptyState: {
    padding: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
