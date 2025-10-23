import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';
import { useFocusEffect } from 'expo-router';
import { CapturesRepo, CaptureRow } from '../lib/db/sqlite';

export default function AIAnalysisResultScreen() {
  const [captures, setCaptures] = useState<CaptureRow[]>([]);
  const { completedMissions, recentActivities } = usePoints();

  const loadCaptures = useCallback(async () => {
    try {
      const rows = await CapturesRepo.listRecent(500);
      // 시뮬레이션 데이터 필터링 (simulation:// 제외)
      const realCaptures = rows.filter(r => !r.uri.startsWith('simulation://'));
      setCaptures(realCaptures);
    } catch (e) {
      console.warn('AI 분석 캡처 로드 오류:', e);
    }
  }, []);

  useEffect(() => {
    loadCaptures();
  }, [loadCaptures]);

  useFocusEffect(
    useCallback(() => {
      loadCaptures();
    }, [loadCaptures])
  );
  
  // 종합 분석 데이터 생성 (실제 DB 데이터 기반)
  const generateComprehensiveAnalysis = () => {
    // 디폴트 분석 데이터 (촬영한 사진이 없을 때)
    if (captures.length === 0) {
      return {
        totalPhotos: 0,
        totalMissions: completedMissions.length,
        totalActivities: recentActivities.length,
        mostCapturedBrand: '없음',
        brandCount: 0,
        favoriteCategory: '없음',
        categoryCount: 0,
        uniqueBrands: 0,
        avgConfidence: 0,
        brandDiversity: 0,
        recentBrands: [] as string[],
      };
    }

    // 촬영한 브랜드 분석 (DB 데이터 기반)
    const capturedBrands = captures.map(c => c.brand || '기타');
    const brandFrequency = capturedBrands.reduce((acc, brand) => {
      acc[brand] = (acc[brand] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const mostCapturedBrand = Object.entries(brandFrequency)
      .sort(([,a], [,b]) => b - a)[0];

    // 카테고리 분석 (DB 데이터 기반)
    const categories = captures.map(c => c.category || '기타');
    const categoryFrequency = categories.reduce((acc, category) => {
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const favoriteCategory = Object.entries(categoryFrequency)
      .sort(([,a], [,b]) => b - a)[0];

    // 평균 신뢰도 계산
    const confidences = captures.filter(c => c.confidence).map(c => c.confidence!);
    const avgConfidence = confidences.length 
      ? confidences.reduce((sum, conf) => sum + conf, 0) / confidences.length 
      : 0;

    // 최근 촬영한 브랜드 (최근 5개)
    const recentBrands = captures
      .slice(0, 5)
      .map(c => c.brand || '기타')
      .filter((brand, index, self) => self.indexOf(brand) === index);

    return {
      totalPhotos: captures.length,
      totalMissions: completedMissions.length,
      totalActivities: recentActivities.length,
      mostCapturedBrand: mostCapturedBrand ? mostCapturedBrand[0] : '없음',
      brandCount: mostCapturedBrand ? mostCapturedBrand[1] : 0,
      favoriteCategory: favoriteCategory ? favoriteCategory[0] : '없음',
      categoryCount: favoriteCategory ? favoriteCategory[1] : 0,
      uniqueBrands: Object.keys(brandFrequency).length,
      brandDiversity: Object.keys(brandFrequency).length / captures.length,
      avgConfidence,
      recentBrands,
    };
  };

  const analysis = generateComprehensiveAnalysis();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI 종합 분석</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* 종합 요약 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📊 종합 요약</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{analysis.totalPhotos}</Text>
              <Text style={styles.summaryLabel}>촬영한 제품</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{analysis.totalMissions}</Text>
              <Text style={styles.summaryLabel}>완료한 미션</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{analysis.uniqueBrands}</Text>
              <Text style={styles.summaryLabel}>다양한 브랜드</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{(analysis.brandDiversity * 100).toFixed(0)}%</Text>
              <Text style={styles.summaryLabel}>브랜드 다양성</Text>
            </View>
          </View>
        </View>

        {/* 촬영한 브랜드 분석 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📸 촬영한 브랜드 분석</Text>
          <View style={styles.analysisSection}>
            <View style={styles.analysisRow}>
              <Text style={styles.analysisLabel}>최근 촬영한 브랜드:</Text>
              <Text style={styles.analysisValue}>
                {analysis.recentBrands.length > 0 
                  ? analysis.recentBrands.join(', ') 
                  : '아직 촬영한 브랜드가 없습니다'}
              </Text>
            </View>
            <View style={styles.analysisRow}>
              <Text style={styles.analysisLabel}>가장 많이 촬영한 브랜드:</Text>
              <Text style={styles.analysisValue}>
                {analysis.mostCapturedBrand !== '없음' 
                  ? `${analysis.mostCapturedBrand} (${analysis.brandCount}회)` 
                  : '없음'}
              </Text>
            </View>
            <View style={styles.analysisRow}>
              <Text style={styles.analysisLabel}>브랜드 탐험가 점수:</Text>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressBarFill, { 
                    width: `${analysis.totalPhotos > 0 ? Math.round(analysis.brandDiversity * 100) : 0}%`, 
                    backgroundColor: '#9B59B6' 
                  }]} />
                </View>
                <Text style={styles.progressText}>
                  {analysis.totalPhotos > 0 ? Math.round(analysis.brandDiversity * 100) : 0}점
                </Text>
              </View>
            </View>
            <View style={styles.analysisRow}>
              <Text style={styles.analysisLabel}>총 활동 횟수:</Text>
              <Text style={styles.analysisValue}>
                사진 {analysis.totalPhotos}장 + 미션 {analysis.totalMissions}회 + 활동 {analysis.totalActivities}회
              </Text>
            </View>
            <View style={styles.analysisRow}>
              <Text style={styles.analysisLabel}>평균 인식 신뢰도:</Text>
              <Text style={styles.analysisValue}>
                {analysis.totalPhotos > 0 
                  ? `${(analysis.avgConfidence * 100).toFixed(1)}%` 
                  : '데이터 없음'}
              </Text>
            </View>
          </View>
        </View>

        {/* 카테고리 분석 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📂 카테고리 분석</Text>
          <View style={styles.priceAnalysis}>
            <View style={styles.priceItem}>
              <Text style={styles.priceLabel}>가장 많이 촬영한 카테고리</Text>
              <View style={styles.priceBarContainer}>
                <Text style={styles.analysisValue}>
                  {analysis.favoriteCategory !== '없음' 
                    ? `${analysis.favoriteCategory} (${analysis.categoryCount}회)` 
                    : '아직 데이터가 없습니다'}
                </Text>
              </View>
            </View>
            <View style={styles.priceItem}>
              <Text style={styles.priceLabel}>총 촬영 수</Text>
              <View style={styles.priceBarContainer}>
                <View style={styles.priceBar}>
                  <View style={[styles.priceBarFill, { 
                    width: `${Math.min((analysis.totalPhotos / 50) * 100, 100)}%`, 
                    backgroundColor: '#4A90E2' 
                  }]} />
                </View>
                <Text style={styles.priceCount}>{analysis.totalPhotos}장</Text>
              </View>
            </View>
            <View style={styles.priceItem}>
              <Text style={styles.priceLabel}>고유 브랜드 수</Text>
              <View style={styles.priceBarContainer}>
                <View style={styles.priceBar}>
                  <View style={[styles.priceBarFill, { 
                    width: `${Math.min((analysis.uniqueBrands / 20) * 100, 100)}%`, 
                    backgroundColor: '#9B59B6' 
                  }]} />
                </View>
                <Text style={styles.priceCount}>{analysis.uniqueBrands}개</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 브랜드 트렌드 분석 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📈 브랜드 트렌드 분석</Text>
          <View style={styles.trendAnalysis}>
            <View style={styles.trendItem}>
              <Text style={styles.trendLabel}>현재 인기 트렌드</Text>
              <Text style={styles.trendValue}>
                {analysis.totalPhotos > 10 ? 'AI 기반 개인화, 메타버스 브랜딩' : 
                 analysis.totalPhotos > 5 ? '지속가능성, 로컬 브랜드' : 
                 '미니멀 디자인, 프리미엄 경험'}
              </Text>
            </View>
            <View style={styles.trendItem}>
              <Text style={styles.trendLabel}>성장 브랜드</Text>
              <Text style={styles.trendValue}>
                {analysis.totalMissions > 15 ? '테크 브랜드, 럭셔리 브랜드' :
                 analysis.totalMissions > 8 ? '친환경 브랜드, 로컬 브랜드' :
                 '스타트업 브랜드, 니치 브랜드'}
              </Text>
            </View>
            <View style={styles.trendItem}>
              <Text style={styles.trendLabel}>사용자 트렌드 적합도</Text>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressBarFill, { width: '85%', backgroundColor: '#4A90E2' }]} />
                </View>
                <Text style={styles.progressText}>85%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 쇼핑 성향 분석 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🛒 쇼핑 성향 분석</Text>
          <View style={styles.shoppingAnalysis}>
            <View style={styles.shoppingItem}>
              <Text style={styles.shoppingLabel}>구매 성향</Text>
              <Text style={styles.shoppingValue} numberOfLines={1}>계획성 70% VS 충동구매 30%</Text>
            </View>
            <View style={styles.shoppingItem}>
              <Text style={styles.shoppingLabel}>브랜드 충성도</Text>
              <Text style={styles.shoppingValue}>높음 (동일 브랜드 재구매 선호)</Text>
            </View>
            <View style={styles.shoppingItem}>
              <Text style={styles.shoppingLabel}>가격 민감도</Text>
              <Text style={styles.shoppingValue}>중간 (품질과 가격의 균형 추구)</Text>
            </View>
          </View>
        </View>

        {/* 라이프스타일 분석 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🌟 라이프스타일 분석</Text>
          <View style={styles.lifestyleAnalysis}>
            <View style={styles.lifestyleItem}>
              <Text style={styles.lifestyleLabel}>라이프스타일 유형</Text>
              <Text style={styles.lifestyleValue}>
                {analysis.totalPhotos > 15 ? '프리미엄 라이프스타일러' :
                 analysis.totalPhotos > 8 ? '액티브 라이프스타일러' :
                 '트렌드 세터'}
              </Text>
            </View>
            <View style={styles.lifestyleItem}>
              <Text style={styles.lifestyleLabel}>관심 카테고리</Text>
              <Text style={styles.lifestyleValue}>
                {analysis.favoriteCategory === '스포츠' ? '스포츠, 건강, 액티브 웨어' :
                 analysis.favoriteCategory === '카페' ? '카페, 디저트, 라이프스타일' :
                 analysis.favoriteCategory === '패션' ? '패션, 뷰티, 트렌드' :
                 '다양한 카테고리, 브랜드 탐험'}
              </Text>
            </View>
            <View style={styles.lifestyleItem}>
              <Text style={styles.lifestyleLabel}>소비 패턴</Text>
              <Text style={styles.lifestyleValue}>
                {analysis.totalMissions > 20 ? '럭셔리 중심, 브랜드 가치 중시' :
                 analysis.totalMissions > 10 ? '경험 중심 소비, 품질 중시' :
                 '합리적 소비, 트렌드 민감'}
              </Text>
            </View>
          </View>
        </View>

        {/* AI 추천 Brand */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>⭐ AI 추천 Brand</Text>
          <View style={styles.recommendedBrandsList}>
            <View style={styles.recommendedBrandItem}>
              <Text style={styles.recommendedBrandName}>아디다스</Text>
              <Text style={styles.recommendedBrandReason}>스포츠 브랜드 선호도가 높아 추천</Text>
            </View>
            <View style={styles.recommendedBrandItem}>
              <Text style={styles.recommendedBrandName}>투썸플레이스</Text>
              <Text style={styles.recommendedBrandReason}>프리미엄 카페 브랜드 관심도 높음</Text>
            </View>
            <View style={styles.recommendedBrandItem}>
              <Text style={styles.recommendedBrandName}>자라</Text>
              <Text style={styles.recommendedBrandReason}>패션 트렌드에 민감한 성향으로 추천</Text>
            </View>
            <View style={styles.recommendedBrandItem}>
              <Text style={styles.recommendedBrandName}>맥도날드</Text>
              <Text style={styles.recommendedBrandReason}>패스트푸드 카테고리 관심도 높음</Text>
            </View>
          </View>
        </View>

        {/* Wish Brand */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💫 Wish Brand</Text>
          <View style={styles.wishBrandsList}>
            {(() => {
              // 동적 Wish Brand 생성 (촬영한 브랜드와 미션 완료에 따라 변경)
              const wishBrands = [];
              
              // 촬영한 브랜드가 있으면 관련 브랜드 추천
              if (analysis.mostCapturedBrand !== '없음') {
                wishBrands.push({
                  name: analysis.mostCapturedBrand,
                  reason: `가장 많이 촬영한 브랜드로 높은 관심도 보임`
                });
              }
              
              // 카테고리별 관련 브랜드
              if (analysis.favoriteCategory === '스포츠') {
                wishBrands.push({ name: '푸마', reason: '스포츠 카테고리 선호도 높음' });
                wishBrands.push({ name: '언더아머', reason: '프리미엄 스포츠 브랜드 관심' });
              } else if (analysis.favoriteCategory === '카페') {
                wishBrands.push({ name: '이디야', reason: '카페 브랜드 다양성 선호' });
                wishBrands.push({ name: '커피빈', reason: '프리미엄 카페 경험 추구' });
              } else if (analysis.favoriteCategory === '패션') {
                wishBrands.push({ name: 'H&M', reason: '패션 트렌드 민감성 높음' });
                wishBrands.push({ name: '무지', reason: '심플한 디자인 선호' });
              } else {
                wishBrands.push({ name: '삼성', reason: '다양한 카테고리 관심도 높음' });
                wishBrands.push({ name: 'LG', reason: '브랜드 다양성 추구' });
              }
              
              // 미션 완료 수에 따른 추가 브랜드
              if (analysis.totalMissions > 5) {
                wishBrands.push({ name: '구찌', reason: '적극적인 브랜드 탐색 성향' });
              }
              if (analysis.totalMissions > 10) {
                wishBrands.push({ name: '루이비통', reason: '럭셔리 브랜드에 대한 관심 증가' });
              }
              
              // 최대 6개까지 표시
              return wishBrands.slice(0, 6).map((brand, index) => (
                <View key={index} style={styles.wishBrandItem}>
                  <Text style={styles.wishBrandName}>{brand.name}</Text>
                  <Text style={styles.wishBrandReason}>{brand.reason}</Text>
                </View>
              ));
            })()}
          </View>
          
          <View style={styles.wishAnalysis}>
            <Text style={styles.wishAnalysisTitle}>AI Wish 성향 분석</Text>
            <Text style={styles.wishAnalysisText}>
              {analysis.totalMissions > 10 
                ? '사용자는 매우 적극적인 브랜드 탐색 성향을 보이며, 다양한 카테고리의 프리미엄 브랜드에 높은 관심을 가지고 있습니다.'
                : analysis.totalMissions > 5
                ? '사용자는 적극적인 브랜드 탐색 성향을 보이며, 선호 카테고리의 브랜드들을 꾸준히 탐색하고 있습니다.'
                : '사용자는 브랜드 탐색을 시작하는 단계로, 선호하는 카테고리의 브랜드들에 관심을 보이고 있습니다.'
              }
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  analysisSection: {
    gap: 12,
  },
  analysisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  analysisLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  analysisValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  priceAnalysis: {
    gap: 12,
  },
  priceItem: {
    flexDirection: 'column',
    gap: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  priceBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  priceBarFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  priceCount: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
    textAlign: 'right',
    minWidth: 120,
  },
  sentimentAnalysis: {
    gap: 12,
  },
  sentimentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sentimentLabel: {
    fontSize: 14,
    color: '#666',
    width: 60,
  },
  sentimentBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  sentimentBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  sentimentValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    width: 50,
    textAlign: 'right',
  },
  recommendedBrandsList: {
    gap: 12,
  },
  recommendedBrandItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  recommendedBrandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  recommendedBrandReason: {
    fontSize: 12,
    color: '#666',
    flex: 1,
    textAlign: 'right',
  },
  wishBrandsList: {
    gap: 12,
    marginBottom: 20,
  },
  wishBrandItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  wishBrandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  wishBrandReason: {
    fontSize: 12,
    color: '#666',
    flex: 1,
    textAlign: 'right',
  },
  wishAnalysis: {
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  wishAnalysisTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  wishAnalysisText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  trendAnalysis: {
    gap: 12,
  },
  trendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  trendLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  trendValue: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  shoppingAnalysis: {
    gap: 12,
  },
  shoppingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  shoppingLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  shoppingValue: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  lifestyleAnalysis: {
    gap: 12,
  },
  lifestyleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  lifestyleLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  lifestyleValue: {
    fontSize: 14,
    color: '#9B59B6',
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  priceBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  /* duplicate keys removed above */
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginRight: 8,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 35,
  },
});