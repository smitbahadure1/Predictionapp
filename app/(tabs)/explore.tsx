import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { MASTER_PREDICTIONS } from '@/constants/mockData';

const { width } = Dimensions.get('window');

const TRENDING_TOPICS = [
  '#AI_Revolution', '#2026Election', '#SpaceX', '#WorldCup', '#GTA6', '#CryptoRegulation'
];

const COLLECTIONS = [
  {
    id: 1,
    title: 'The Future of Tech',
    subtitle: 'AI, Robots & Space',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/1024px-ChatGPT_logo.svg.png',
    color: '#E3F2FD',
  },
  {
    id: 2,
    title: 'Global Politics',
    subtitle: 'Elections & Policy',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/1200px-Flag_of_the_United_States.svg.png',
    color: '#F3E5F5',
  },
];

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // Get random "Popular" predictions (just using slice for mock)
  const popularPredictions = (MASTER_PREDICTIONS || []).slice(0, 6);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Explore</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Ionicons name="search-outline" size={20} color="#666" style={{ marginRight: 10 }} />
              <TextInput
                placeholder="Search topics, questions..."
                placeholderTextColor="#999"
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Topics of the Moment */}
          <View style={styles.topicsContainer}>
            <Text style={styles.sectionTitle}>Trending Topics</Text>
            <View style={styles.topicsGrid}>
              {TRENDING_TOPICS.map((topic, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.topicChip}
                  onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                >
                  <Text style={styles.topicText}>{topic}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Curated Collections */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Curated Collections</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {COLLECTIONS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.collectionCard, { backgroundColor: item.color }]}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
              >
                <View style={styles.collectionTextContainer}>
                  <Text style={styles.collectionSubtitle}>{item.subtitle}</Text>
                  <Text style={styles.collectionTitle}>{item.title}</Text>
                  <View style={styles.readMoreBtn}>
                    <Text style={styles.readMoreText}>View Collection</Text>
                  </View>
                </View>
                <Image source={{ uri: item.image }} style={styles.collectionImage} resizeMode="contain" />
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Browse Categories */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
          </View>
          <View style={styles.categoriesRow}>
            <TouchableOpacity
              style={styles.categoryCircle}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="hardware-chip" size={24} color="#1565C0" />
              </View>
              <Text style={styles.categoryName}>Tech</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.categoryCircle}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="football" size={24} color="#2E7D32" />
              </View>
              <Text style={styles.categoryName}>Sports</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.categoryCircle}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#F3E5F5' }]}>
                <Ionicons name="globe" size={24} color="#7B1FA2" />
              </View>
              <Text style={styles.categoryName}>Politics</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.categoryCircle}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#FFF3E0' }]}>
                <Ionicons name="musical-notes" size={24} color="#EF6C00" />
              </View>
              <Text style={styles.categoryName}>Music</Text>
            </TouchableOpacity>
          </View>

          {/* Popular Questions */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Questions</Text>
          </View>
          <View style={styles.listContainer}>
            {popularPredictions.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.listItem}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Image source={{ uri: item.image }} style={styles.listImage} />
                <View style={styles.listContent}>
                  <Text style={styles.listQuestion} numberOfLines={2}>{item.question}</Text>
                  <Text style={styles.listCategory}>{item.category} • {item.volume}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
              </TouchableOpacity>
            ))}
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 25,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  topicsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  topicChip: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  topicText: {
    color: '#333',
    fontWeight: '500',
    fontSize: 14,
  },
  horizontalScroll: {
    paddingLeft: 20,
    marginBottom: 30,
  },
  collectionCard: {
    width: width * 0.75,
    height: 140,
    marginRight: 15,
    borderRadius: 20,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  collectionTextContainer: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'center',
  },
  collectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  collectionSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  readMoreBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
  collectionImage: {
    width: 100,
    height: 100,
    position: 'absolute',
    right: -10,
    bottom: -10,
    opacity: 0.8,
  },
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginBottom: 30,
  },
  categoryCircle: {
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 15,
    backgroundColor: '#eee',
  },
  listContent: {
    flex: 1,
  },
  listQuestion: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 4,
  },
  listCategory: {
    fontSize: 12,
    color: '#888',
  },
});
