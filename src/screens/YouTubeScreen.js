import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { Header } from '../components/Header';
import { YouTubePostCard } from '../components/YouTubePostCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { fetchYouTubeCommunityPosts } from '../services/youtubeApi';
import { COLORS, SPACING } from '../constants/theme';

/**
 * YouTube Community Posts screen (card-only feed from channel /posts).
 */
export const YouTubeScreen = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const isTablet = width >= 768;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const hasLoadedRef = useRef(false);

  const loadPosts = useCallback(async (bypassCache = false) => {
    try {
      setError(null);
      if (!bypassCache && !hasLoadedRef.current) {
        const cached = await fetchYouTubeCommunityPosts({ bypassCache: false });
        if (Array.isArray(cached) && cached.length > 0) {
          setPosts(cached);
          setLoading(false);
        }
      }

      const fresh = await fetchYouTubeCommunityPosts({ bypassCache: true });
      if (Array.isArray(fresh)) {
        setPosts(fresh);
      }
      hasLoadedRef.current = true;
    } catch (e) {
      if (posts.length === 0) {
        setError('Unable to load YouTube posts right now. Please try again.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [posts.length]);

  useFocusEffect(
    useCallback(() => {
      loadPosts(false);
    }, [])
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadPosts(true);
  }, [loadPosts]);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={[styles.cardWrapper, isTablet && styles.tabletContainer]}>
        <YouTubePostCard post={item} />
      </View>
    ),
    [isTablet]
  );

  const keyExtractor = useCallback((item, index) => item.id?.toString() || String(index), []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        onSearchPress={() => navigation.navigate('Search')}
        onProfilePress={() => navigation.navigate('Account')}
      />

      {loading && posts.length === 0 ? (
        <View style={styles.loadingContainer}>
          <LoadingSkeleton count={3} />
        </View>
      ) : error && posts.length === 0 ? (
        <EmptyState
          icon="logo-youtube"
          title="No YouTube Posts Available"
          subtitle={error}
          onRetry={() => loadPosts(true)}
        />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListEmptyComponent={
            <EmptyState
              icon="logo-youtube"
              title="No Posts Found"
              subtitle="Pull down to refresh and check for the latest Whiteswan TV YouTube posts."
              onRetry={() => loadPosts(true)}
            />
          }
          initialNumToRender={4}
          maxToRenderPerBatch={4}
          windowSize={5}
          removeClippedSubviews
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: SPACING.md, paddingBottom: 24 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    paddingTop: SPACING.md,
  },
  cardWrapper: {
    paddingHorizontal: SPACING.md,
  },
  tabletContainer: {
    maxWidth: 760,
    alignSelf: 'center',
    width: '100%',
  },
});

export default YouTubeScreen;
