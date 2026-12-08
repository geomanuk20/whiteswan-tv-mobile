import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING, RADIUS } from '../constants/theme';

export const YouTubePostCard = ({ post }) => {
  const { colors, isDarkMode } = useTheme();
  const [imgError, setImgError] = useState(false);

  const handleShare = async () => {
    try {
      const shareBody = post?.text
        ? `${post.text}\n\n${post.url}`
        : post?.url || 'Whiteswan TV News';
      await Share.share({
        message: shareBody,
        url: post?.url,
      });
    } catch (e) {}
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      {/* Card Header: Channel Avatar, Name, Time */}
      <View style={styles.headerRow}>
        {post.authorAvatar ? (
          <Image source={{ uri: post.authorAvatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Ionicons name="logo-youtube" size={18} color="#FFFFFF" />
          </View>
        )}

        <View style={{ flex: 1 }}>
          <Text style={[styles.authorName, { color: colors.text }]} numberOfLines={1}>
            {post.authorName}
          </Text>
          {Boolean(post.publishedText) && (
            <Text style={[styles.publishedText, { color: colors.textSecondary }]}>
              {post.publishedText}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.shareBtn,
            { backgroundColor: isDarkMode ? '#1E293B' : '#F1F5F9' },
          ]}
          onPress={handleShare}
          activeOpacity={0.8}
        >
          <Ionicons name="share-social-outline" size={16} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Full Post Caption / Text */}
      {Boolean(post.text) && (
        <Text style={[styles.postText, { color: colors.text }]}>
          {post.text}
        </Text>
      )}

      {/* Full-Size Uncropped Post Image */}
      {Boolean(post.imageUrl) && !imgError && (
        <View
          style={[
            styles.imageWrapper,
            {
              aspectRatio: post.imageAspectRatio || 1,
              backgroundColor: isDarkMode ? '#141A26' : '#F1F5F9',
            },
          ]}
        >
          <Image
            source={{ uri: post.imageUrl }}
            style={styles.postImage}
            resizeMode="contain"
            onError={() => setImgError(true)}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  avatarFallback: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF0000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
  },
  publishedText: {
    fontSize: 11,
    marginTop: 1,
  },
  postText: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 10,
  },
  imageWrapper: {
    width: '100%',
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  shareBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default YouTubePostCard;
