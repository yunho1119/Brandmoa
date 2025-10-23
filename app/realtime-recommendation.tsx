import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import BottomNavigation from './components/BottomNavigation';

interface Recommendation {
  id: number;
  title: string;
  reason: string;
  confidence: number;
  category: string;
  logo: string;
  logoColor: string;
  bgColor: string;
  price: string;
  tags: string[];
}

export default function RealtimeRecommendationScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    // AI 추천 로딩 시뮬레이션
    setTimeout(() => {
      const aiRecommendations: Recommendation[] = [
        {
          id: 1,
          title: '젠틀몬스터 선글라스',
          reason: '2024 트렌드 1위! 연예인들이 가장 많이 착용하는 디자이너 선글라스',
          confidence: 96,
          category: 'Fashion',
          logo: 'glasses',
          logoColor: '#000000',
          bgColor: '#F8F8F8',
          price: '198,000원 → 158,400원 (20% 세일)',
          tags: ['핫딜', '연예인픽', '한정판매']
        },
        {
          id: 2,
          title: '골든구스 스니커즈',
          reason: '올해 가장 핫한 럭셔리 스니커즈! 이탈리아 핸드메이드의 감성',
          confidence: 93,
          category: 'Luxury',
          logo: 'walk',
          logoColor: '#D4AF37',
          bgColor: '#FFFFFF',
          price: '650,000원 → 520,000원 (130,000원 할인)',
          tags: ['핫딜', '럭셔리', '핸드메이드']
        },
        {
          id: 3,
          title: '루이비통 미니백',
          reason: 'MZ세대 필수템! 작은 가방 트렌드의 끝판왕',
          confidence: 91,
          category: 'Luxury',
          logo: 'bag',
          logoColor: '#8B4513',
          bgColor: '#F4E4BC',
          price: '2,450,000원 → 2,205,000원 (10% 세일)',
          tags: ['MZ핫템', '세일', '한정수량']
        },
        {
          id: 4,
          title: '디올 립글로우',
          reason: '틱톡에서 1억뷰 돌파! 자연스러운 입술 메이크업의 신화',
          confidence: 89,
          category: 'Beauty',
          logo: 'heart',
          logoColor: '#E91E63',
          bgColor: '#FCE4EC',
          price: '52,000원 → 41,600원 (20% 할인)',
          tags: ['틱톡핫템', '세일', '자연메이크업']
        },
        {
          id: 5,
          title: '스톤아일랜드 후드',
          reason: '스트릿 패션의 성지! 힙합 아티스트들이 사랑하는 브랜드',
          confidence: 87,
          category: 'Streetwear',
          logo: 'diamond',
          logoColor: '#000000',
          bgColor: '#90EE90',
          price: '380,000원 → 304,000원 (20% 세일)',
          tags: ['스트릿패션', '힙합', '세일']
        },
        {
          id: 6,
          title: '아크네 스튜디오 니트',
          reason: '미니멀 럭셔리의 대표주자! 심플하면서 고급스러운 디자인',
          confidence: 85,
          category: 'Minimalist',
          logo: 'shirt',
          logoColor: '#000000',
          bgColor: '#F5F5F5',
          price: '420,000원 → 336,000원 (84,000원 할인)',
          tags: ['미니멀', '럭셔리', '핫딜']
        }
      ];
      
      setRecommendations(aiRecommendations);
      setIsLoading(false);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, 2000);
  }, []);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return '#4CAF50';
    if (confidence >= 80) return '#FF9500';
    return '#FF5722';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>실시간 AI 추천</Text>
        <TouchableOpacity style={styles.refreshButton}>
          <Ionicons name="refresh" size={24} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* AI 분석 상태 */}
        <View style={styles.aiStatusSection}>
          <View style={styles.aiStatusCard}>
            <View style={styles.aiIcon}>
              <Ionicons name="brain" size={24} color="#4A90E2" />
            </View>
            <View style={styles.aiStatusText}>
              <Text style={styles.aiTitle}>AI 실시간 분석</Text>
              <Text style={styles.aiSubtitle}>
                {isLoading ? '브랜드 성향 분석 중...' : '개인 맞춤 추천 완료'}
              </Text>
            </View>
            {isLoading && (
              <ActivityIndicator size="small" color="#4A90E2" />
            )}
          </View>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={styles.loadingText}>AI가 당신의 취향을 분석하고 있습니다...</Text>
            <View style={styles.loadingSteps}>
              <Text style={styles.loadingStep}>✓ 브랜드 성향 분석</Text>
              <Text style={styles.loadingStep}>✓ 가격 패턴 분석</Text>
              <Text style={styles.loadingStep}>⏳ 개인 맞춤 추천 생성</Text>
            </View>
          </View>
        ) : (
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* 추천 리스트 */}
            <View style={styles.recommendationSection}>
              <Text style={styles.sectionTitle}>🎯 지금 당신에게 딱 맞는 브랜드</Text>
              <Text style={styles.sectionSubtitle}>AI가 실시간으로 분석한 맞춤 추천</Text>
              
              {recommendations.map((item, index) => (
                <TouchableOpacity key={item.id} style={styles.recommendationCard}>
                  {/* 신뢰도 배지 */}
                  <View style={[styles.confidenceBadge, { backgroundColor: getConfidenceColor(item.confidence) }]}>
                    <Text style={styles.confidenceText}>{item.confidence}%</Text>
                  </View>
                  
                  {/* 브랜드 로고 */}
                  <View style={[styles.brandLogo, { backgroundColor: item.bgColor }]}>
                    <Ionicons name={item.logo as any} size={24} color={item.logoColor} />
                  </View>
                  
                  {/* 콘텐츠 */}
                  <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.brandTitle}>{item.title}</Text>
                      <Text style={styles.brandPrice}>{item.price}</Text>
                    </View>
                    
                    <Text style={styles.recommendationReason}>{item.reason}</Text>
                    
                    {/* 태그들 */}
                    <View style={styles.tagsContainer}>
                      {item.tags.map((tag, tagIndex) => (
                        <View key={tagIndex} style={styles.tag}>
                          <Text style={styles.tagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                    
                    {/* AI 분석 아이콘 */}
                    <View style={styles.aiAnalysisIcon}>
                      <Ionicons name="sparkles" size={16} color="#4A90E2" />
                      <Text style={styles.aiAnalysisText}>AI 분석</Text>
                    </View>
                  </View>
                  
                  {/* 화살표 */}
                  <Ionicons name="chevron-forward" size={20} color="#CCC" />
                </TouchableOpacity>
              ))}
            </View>

            {/* 추가 정보 */}
            <View style={styles.infoSection}>
              <View style={styles.infoCard}>
                <Ionicons name="information-circle" size={24} color="#4A90E2" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>AI 추천 기준</Text>
                  <Text style={styles.infoText}>
                    • 개인 브랜드 성향 (MBTI: ENFP){'\n'}
                    • 최근 구매 패턴 분석{'\n'}
                    • 시간대별 소비 습관{'\n'}
                    • 실시간 트렌드 반영
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        )}

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      <BottomNavigation activeTab="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  refreshButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  aiStatusSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  aiStatusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    padding: 16,
  },
  aiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  aiStatusText: {
    flex: 1,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  aiSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
    textAlign: 'center',
  },
  loadingSteps: {
    marginTop: 24,
    alignItems: 'flex-start',
  },
  loadingStep: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  recommendationSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    position: 'relative',
  },
  confidenceBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  confidenceText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  brandLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  brandPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  recommendationReason: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 11,
    color: '#4A90E2',
    fontWeight: '500',
  },
  aiAnalysisIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiAnalysisText: {
    fontSize: 11,
    color: '#4A90E2',
    marginLeft: 4,
    fontWeight: '500',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
  },
});
