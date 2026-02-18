import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Linking,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

// Data Types
interface NewsArticle {
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    publishedAt: string;
    source: {
        name: string;
    };
}

export default function NewsScreen() {
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(false);

    // Fetch News from Open API
    const fetchNews = async () => {
        try {
            setError(false);
            // Using saurav.tech open API (mirror of NewsAPI) for US General Headlines
            // This is a free, public endpoint that doesn't require an API key
            const response = await fetch('https://saurav.tech/NewsAPI/top-headlines/category/general/us.json');
            const data = await response.json();

            if (data.articles) {
                // Filter out articles with no images/removed content
                const validArticles = data.articles.filter((a: any) =>
                    a.urlToImage && a.title !== '[Removed]' && a.description
                );
                setArticles(validArticles);
            }
        } catch (e) {
            console.error("Failed to fetch news", e);
            setError(true);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchNews();
    };

    const openStory = (url: string) => {
        Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
    };

    // Helper to format time
    const formatTime = (isoString: string) => {
        try {
            const date = new Date(isoString);
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch (e) {
            return '';
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={{ flex: 1, backgroundColor: '#fff' }}>

                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Global Headlines</Text>
                    <TouchableOpacity
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            fetchNews();
                        }}
                        style={styles.iconButton}
                    >
                        <Ionicons name="refresh-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.headerSubtitle}>Real-time updates from around the world.</Text>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#000" />
                        <Text style={{ marginTop: 10, color: '#666' }}>Fetching latest news...</Text>
                    </View>
                ) : error ? (
                    <View style={styles.loadingContainer}>
                        <Ionicons name="cloud-offline-outline" size={48} color="#ccc" />
                        <Text style={{ marginTop: 10, color: '#666' }}>Unable to load news.</Text>
                        <TouchableOpacity
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                fetchNews();
                            }}
                            style={{ marginTop: 15, padding: 10, backgroundColor: '#eee', borderRadius: 8 }}
                        >
                            <Text>Try Again</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                    >

                        {/* Featured Story (first item) */}
                        {articles.length > 0 && (
                            <>
                                <Text style={styles.sectionTitle}>Top Story</Text>
                                <TouchableOpacity
                                    style={styles.heroCard}
                                    activeOpacity={0.9}
                                    onPress={() => {
                                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                        openStory(articles[0].url);
                                    }}
                                >
                                    <Image source={{ uri: articles[0].urlToImage }} style={styles.heroImage} resizeMode="cover" />
                                    <View style={styles.heroOverlay}>
                                        <View style={styles.categoryTag}>
                                            <Text style={styles.categoryText}>Breaking</Text>
                                        </View>
                                        <Text style={styles.heroTitle} numberOfLines={3}>{articles[0].title}</Text>
                                        <View style={styles.heroFooter}>
                                            <Text style={styles.heroSource}>{articles[0].source.name} • {formatTime(articles[0].publishedAt)}</Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </>
                        )}

                        {/* News List */}
                        <Text style={styles.sectionTitle}>Latest Updates</Text>
                        <View style={styles.newsList}>
                            {articles.slice(1).map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.newsItem}
                                    onPress={() => {
                                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                        openStory(item.url);
                                    }}
                                >
                                    <Image source={{ uri: item.urlToImage }} style={styles.thumbnail} resizeMode="cover" />
                                    <View style={styles.newsContent}>
                                        <View style={styles.newsHeader}>
                                            <Text style={styles.newsSource} numberOfLines={1}>{item.source.name}</Text>
                                            <Text style={styles.newsTime}>{formatTime(item.publishedAt)}</Text>
                                        </View>
                                        <Text style={styles.newsTitle} numberOfLines={3}>{item.title}</Text>

                                        {/* Predict Button (Visual link only) */}
                                        <View style={styles.linkButton}>
                                            <Text style={styles.linkButtonText}>Read Full Story</Text>
                                            <Ionicons name="arrow-forward" size={12} color="#007AFF" style={{ marginLeft: 4 }} />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>

                    </ScrollView>
                )}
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
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 100, // push down a bit
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#000',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#666',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    iconButton: {
        padding: 5,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
        marginHorizontal: 20,
        marginBottom: 15,
    },
    heroCard: {
        height: 240,
        marginHorizontal: 20,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#eee',
        marginBottom: 25,
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        justifyContent: 'flex-end',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    categoryTag: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    categoryText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    heroTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
        lineHeight: 26,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    heroFooter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    heroSource: {
        color: '#ddd',
        fontSize: 12,
        fontWeight: '500',
    },
    newsList: {
        paddingHorizontal: 20,
    },
    newsItem: {
        flexDirection: 'row',
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    thumbnail: {
        width: 100,
        height: 100,
        borderRadius: 12,
        backgroundColor: '#eee',
        marginRight: 15,
    },
    newsContent: {
        flex: 1,
        height: 100,
        justifyContent: 'space-between',
    },
    newsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    newsSource: {
        fontSize: 10,
        color: '#666',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        maxWidth: 120,
    },
    newsTime: {
        fontSize: 10,
        color: '#999',
    },
    newsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        lineHeight: 20,
    },
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    linkButtonText: {
        fontSize: 12,
        color: '#007AFF',
        fontWeight: '600',
    },
});
