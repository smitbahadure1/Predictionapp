import React, { useState, useCallback, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { MASTER_PREDICTIONS, Prediction } from '@/constants/mockData';

const CATEGORIES = ['All', 'Politics', 'Tech', 'Sports', 'Culture', 'Music'];

const CATEGORY_SUB_MAP: Record<string, string[]> = {
  'All': ['Trending', 'Newest', 'Top Rated'],
  'Politics': ['All', 'US Election', 'Global', 'Policy', 'Crypto Regulation'],
  'Tech': ['All', 'Design', 'Software', 'Artificial Intelligence', 'Hardware'],
  'Sports': ['All', 'NBA', 'Football', 'F1', 'Tennis', 'UFC'],
  'Culture': ['All', 'Movies', 'Celebrities', 'Internet Trends', 'Fashion'],
  'Music': ['All', 'Hip Hop', 'Pop', 'Charts', 'Albums'],
};

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');

  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Helper to get shuffled predictions
  const getRandomPredictions = () => {
    return [...MASTER_PREDICTIONS].sort(() => 0.5 - Math.random());
  };

  // Initial load
  useEffect(() => {
    setPredictions(getRandomPredictions());
  }, []);

  // Reset sub-category when main category changes
  useEffect(() => {
    if (selectedCategory === 'All') {
      setSelectedSubCategory('Trending');
    } else {
      setSelectedSubCategory('All');
    }
  }, [selectedCategory]);

  const currentSubCategories = CATEGORY_SUB_MAP[selectedCategory] || [];


  // Refresh handler
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setPredictions(getRandomPredictions());
      setRefreshing(false);
    }, 1500);
  }, []);


  const handleVote = (id: string, vote: string) => {
    // Determine if it is a binary vote (yes/no) or a poll option (optionId)
    setPredictions((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.hasVoted) {
          Alert.alert('Already Voted', 'You can only vote once per prediction!');
          return item;
        }

        // Deep copy to modify
        const updatedItem = { ...item, hasVoted: vote };

        if (item.type === 'binary') {
          // Simplified logic: adjust percentages slightly to simulate vote
          if (vote === 'yes') {
            updatedItem.yesPercent = Math.min((item.yesPercent || 0) + 1, 100);
            updatedItem.noPercent = 100 - updatedItem.yesPercent;
          } else {
            updatedItem.noPercent = Math.min((item.noPercent || 0) + 1, 100);
            updatedItem.yesPercent = 100 - updatedItem.noPercent;
          }
        } else if (item.type === 'poll' && item.options) {
          updatedItem.options = item.options.map(opt => {
            if (opt.id === vote) {
              return { ...opt, percent: Math.min(opt.percent + 1, 100) };
            }
            return opt;
          });
          // Normalize ideally, but for mock simplicty we just add 1
        }

        return updatedItem;
      })
    );
  };

  const filteredPredictions = predictions.filter((p) => {
    // 1. Filter by Main Category
    if (selectedCategory !== 'All' && p.category !== selectedCategory) {
      return false;
    }
    // 2. Filter by Sub Category (if selected and not 'All')
    if (selectedCategory !== 'All' && selectedSubCategory !== 'All') {
      if (p.subCategory !== selectedSubCategory) {
        return false;
      }
    }
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#000" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Home</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <Ionicons name="notifications-outline" size={24} color="#333" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
            <Image
              source={{ uri: 'https://github.com/shadcn.png' }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Top Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {CATEGORIES.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={styles.categoryItem}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedCategory(category);
              }}
            >
              <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>
                {category}
              </Text>
              {selectedCategory === category && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            placeholder="Search anything..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
          <TouchableOpacity>
            <Ionicons name="filter-outline" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Sub Categories (Chips) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          {currentSubCategories.map((subCat, index) => {
            const isActive = selectedSubCategory === subCat;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setSelectedSubCategory(subCat);
                }}
              >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                  {subCat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Prediction Cards */}
        <View style={styles.cardsContainer}>
          {filteredPredictions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No predictions found for {selectedCategory}</Text>
            </View>
          ) : (
            filteredPredictions.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Image source={{ uri: item.image }} style={styles.cardAvatar} />
                  <Text style={styles.cardQuestion}>{item.question}</Text>
                  {item.type === 'binary' && (
                    <Text style={styles.topRightPercent}>{item.yesPercent}%</Text>
                  )}
                </View>

                {item.type === 'poll' && (
                  <View style={styles.pollContainer}>
                    {item.options?.map((option, idx) => (
                      <View key={idx} style={styles.pollOption}>
                        <Text style={styles.pollOptionName}>{option.name}</Text>
                        <View style={styles.pollActions}>
                          <Text style={styles.pollPercent}>{option.percent}%</Text>
                          <TouchableOpacity
                            style={[
                              styles.voteButtonYes,
                              item.hasVoted === option.id && styles.votedButton
                            ]}
                            onPress={() => handleVote(item.id, option.id)}
                            disabled={!!item.hasVoted}
                          >
                            <Text style={[styles.voteTextYes, item.hasVoted === option.id && styles.votedText]}>
                              {item.hasVoted === option.id ? 'Voted' : 'Vote'}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}
                  </View>
                )}

                {item.type === 'binary' && (
                  <View style={styles.binaryContainer}>
                    <TouchableOpacity
                      style={[
                        styles.binaryButtonYes,
                        item.hasVoted === 'yes' && styles.binaryButtonVotedYes,
                        item.hasVoted && item.hasVoted !== 'yes' && styles.binaryButtonDisabled
                      ]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        handleVote(item.id, 'yes');
                      }}
                      disabled={!!item.hasVoted}
                    >
                      <Text style={[styles.binaryButtonTextYes, item.hasVoted === 'yes' && styles.binaryButtonTextVoted]}>
                        Yes {item.yesPercent}%
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.binaryButtonNo,
                        item.hasVoted === 'no' && styles.binaryButtonVotedNo,
                        item.hasVoted && item.hasVoted !== 'no' && styles.binaryButtonDisabled
                      ]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        handleVote(item.id, 'no');
                      }}
                      disabled={!!item.hasVoted}
                    >
                      <Text style={[styles.binaryButtonTextNo, item.hasVoted === 'no' && styles.binaryButtonTextVoted]}>
                        No {item.noPercent}%
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={styles.cardFooter}>
                  <Text style={styles.volumeText}>{item.volume}</Text>
                  <TouchableOpacity onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                    <Ionicons name="bookmark-outline" size={20} color="#999" />
                  </TouchableOpacity>
                </View>
              </View>
            )))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 80,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  iconButton: {
    position: 'relative',
    padding: 5,
  },
  notificationBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    borderWidth: 1,
    borderColor: '#fff',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#eee',
  },
  categoriesScroll: {
    paddingLeft: 20,
    marginTop: 10,
    marginBottom: 15,
    maxHeight: 40,
  },
  categoryItem: {
    marginRight: 25,
    paddingBottom: 5,
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#000',
    fontWeight: 'bold',
  },
  activeIndicator: {
    height: 2,
    backgroundColor: '#000',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 20,
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  chipsScroll: {
    paddingLeft: 20,
    marginBottom: 20,
    maxHeight: 40,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: '#1A1A1A',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  chipTextActive: {
    color: '#fff',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 15,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyStateText: {
    color: '#999',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ECECEC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  cardAvatar: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#333',
  },
  cardQuestion: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: '#000',
  },
  topRightPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  pollContainer: {
    gap: 12,
  },
  pollOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pollOptionName: {
    fontSize: 14,
    color: '#444',
    flex: 1,
  },
  pollActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pollPercent: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 5,
  },
  voteButtonYes: {
    backgroundColor: '#E6F4FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  votedButton: {
    backgroundColor: '#1E1E1E',
  },
  voteTextYes: {
    color: '#007AFF', // Blue-ish
    fontSize: 12,
    fontWeight: '600',
  },
  votedText: {
    color: '#fff',
  },
  voteButtonNo: {
    backgroundColor: '#FFF0F0',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  voteTextNo: {
    color: '#FF3B30', // Red-ish
    fontSize: 12,
    fontWeight: '600',
  },
  binaryContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 5,
    marginBottom: 5,
  },
  binaryButtonYes: {
    flex: 1,
    backgroundColor: '#E6F4FF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  binaryButtonVotedYes: {
    backgroundColor: '#007AFF', // Use a distinct blue when voted yes
  },
  binaryButtonDisabled: {
    opacity: 0.5,
  },
  binaryButtonTextYes: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  binaryButtonTextVoted: {
    color: '#fff',
  },
  binaryButtonNo: {
    flex: 1,
    backgroundColor: '#FFF0F0',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  binaryButtonVotedNo: {
    backgroundColor: '#FF3B30',
  },
  binaryButtonTextNo: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  volumeText: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});
