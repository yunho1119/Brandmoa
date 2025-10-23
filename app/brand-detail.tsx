import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getBrandByKey } from '../lib/data/brandData';
import { usePoints } from './_contexts/PointContext';
import { useProducts } from './_contexts/ProductContext';

export default function BrandDetailScreen() {
  const { brand } = useLocalSearchParams<{ brand?: string }>();
  const brandName = (brand as string) || '브랜드';
  const { productPhotos } = useProducts();
  const { completedMissions } = usePoints();
  
  // 브랜드 정보 가져오기 (한글 이름을 영어 키로 변환)
  const brandKeyMap: { [key: string]: string } = {
    '스타벅스': 'Starbucks',
    '나이키': 'Nike', 
    '아디다스': 'Adidas',
    '맥도날드': 'McDonalds',
    '애플': 'Apple',
    '샤넬': 'Chanel'
  };
  const englishKey = brandKeyMap[brandName] || brandName;
  const brandInfo = getBrandByKey(englishKey);

  // 표시용 브랜드명(KO)과 매칭 키들 구성
  const displayName = brandInfo?.name || brandName;
  const matchKeys = [displayName, englishKey].filter(Boolean) as string[];

  // useState 제거하고 직접 계산 (저장된 사진 필터: KO/EN 모두 허용)
  const photos = productPhotos.filter(p => 
    matchKeys.some(k => p.brand?.toLowerCase().includes(k.toLowerCase()))
  );
  const categoryCount = photos.reduce<Record<string, number>>((acc, p) => {
    const c = p.category || '기타';
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});

  const total = photos.length || 1;
  const preferenceScore = Math.min(99, Math.round((photos.length * 12 + Object.keys(categoryCount).length * 8)));
  const latest = photos[photos.length - 1];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{displayName}</Text>
        <TouchableOpacity onPress={() => {
          // 브랜드 이름을 영어 키로 변환
          const brandKeyMap: { [key: string]: string } = {
            '스타벅스': 'Starbucks',
            '나이키': 'Nike', 
            '아디다스': 'Adidas',
            '맥도날드': 'McDonalds',
            '애플': 'Apple',
            '샤넬': 'Chanel'
          };
          const englishKey = brandKeyMap[brandName] || brandName;
          
          router.push({ 
            pathname: '/camera', 
            params: { 
              brandName: displayName, 
              brandCategory: brandInfo?.category,
              brandKey: englishKey,
              brandPoints: 50 
            } 
          } as any);
        }}>
          <Ionicons name="camera" size={28} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        {/* 1. 나의 브랜드 선호도 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>1. 나의 브랜드 선호도</Text>
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceBarBg}>
              <View style={[styles.preferenceBarFill, { width: `${preferenceScore}%` }]} />
            </View>
            <Text style={styles.preferenceScore}>{preferenceScore}점</Text>
          </View>
          <Text style={styles.preferenceHint}>촬영 수, 카테고리 다양성 등을 고려한 가중치 점수</Text>
        </View>

        {/* 2. 분석 요약 (제품정보/가격/리뷰/관련/추천) */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>2. 분석 요약</Text>
          {latest ? (
            <View style={{ gap: 8 }}>
              <Text style={styles.sectionHead}>제품정보</Text>
              <Text style={styles.paragraph}>
                {latest.analysisResult?.productName || `${brandName} 제품`} · {latest.category || '기타'} · 색상 {latest.analysisResult?.attributes?.color || 'N/A'} · 소재 {latest.analysisResult?.attributes?.material || 'N/A'}
              </Text>

              <Text style={styles.sectionHead}>가격정보</Text>
              <Text style={styles.paragraph}>
                예상 {latest.analysisResult?.priceInfo?.expectedPrice || '-'} / 최소 {latest.analysisResult?.priceInfo?.minPrice || '-'} / 최대 {latest.analysisResult?.priceInfo?.maxPrice || '-'}
              </Text>

              <Text style={styles.sectionHead}>리뷰요약</Text>
              <Text style={styles.paragraph}>
                평점 {latest.analysisResult?.reviewSummary?.overallRating ?? '-'} · 리뷰 {latest.analysisResult?.reviewSummary?.totalReviews ?? '-'}개
              </Text>
              {(latest.analysisResult?.reviewSummary?.keyPoints || []).slice(0,3).map((k: string, i: number) => (
                <Text key={i} style={styles.bullet}>· {k}</Text>
              ))}
              {latest.analysisResult?.reviewSummary?.summary && (
                <Text style={styles.caption}>{latest.analysisResult.reviewSummary.summary}</Text>
              )}

              <Text style={styles.sectionHead}>관련상품</Text>
              <Text style={styles.paragraph}>
                {(latest.analysisResult?.relatedProducts || ['비슷한 카테고리 상품']).slice(0,3).join(', ')}
              </Text>

              <Text style={styles.sectionHead}>추천상품</Text>
              <Text style={styles.paragraph}>
                {(latest.analysisResult?.recommendedProducts || ['선호 패턴 기반 추천']).slice(0,3).join(', ')}
              </Text>
            </View>
          ) : (
            <Text style={styles.emptyText}>아직 분석 데이터가 없습니다. 카메라로 촬영해보세요.</Text>
          )}
        </View>

        {/* 3. 미션 요약 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>3. 미션 요약</Text>
          <View style={styles.missionRow}>
            <View style={styles.missionBadge}><Ionicons name="flash" size={16} color="#FF6B00" /><Text style={styles.missionText}>브랜드 사진 미션</Text></View>
            <View style={styles.missionBadge}><Ionicons name="list" size={16} color="#4A90E2" /><Text style={styles.missionText}>진행 {completedMissions.length}회</Text></View>
          </View>
        </View>

        {/* 4. 브랜드에게 구매요청하기 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>브랜드에게 구매요청하기</Text>
          <Text style={styles.buyDesc}>해당 브랜드의 제품 광고/딜 제안을 지속적으로 받고, 실제 구매 시 역경매로 최적가를 제안받을 수 있습니다.</Text>
          <TouchableOpacity style={styles.buyButton} onPress={() => router.push({ pathname: '/brand-advertiser-setup', params: { brand: brandName } } as any)}>
            <Ionicons name="pricetags" size={18} color="#fff" />
            <Text style={styles.buyButtonText}>구매요청 시작하기</Text>
          </TouchableOpacity>
        </View>

        {/* 사진 썸네일 섹션 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>촬영 사진 ({photos.length}장)</Text>
          <View style={styles.photoGrid}>
            {photos.map((p, i) => (
              <TouchableOpacity 
                key={p.id || i} 
                style={styles.photoContainer}
                onPress={() => router.push({ pathname: '/brand-review', params: { brand: p.brand, photoId: p.id } } as any)}
              >
                <Image 
                  source={{ uri: p.imageUri }} 
                  style={styles.photoThumb}
                />
              </TouchableOpacity>
            ))}
            {photos.length === 0 && <Text style={styles.emptyText}>촬영된 사진이 없습니다.</Text>}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F0F0F0' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 10 },
  emptyText: { fontSize: 12, color: '#999' },

  barRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 160 },
  barItem: { alignItems: 'center', gap: 6 },
  barTrack: { width: 24, height: 110, backgroundColor: '#EEF2F7', borderRadius: 6, overflow: 'hidden', justifyContent: 'flex-end' },
  barFill: { width: '100%', backgroundColor: '#4A90E2' },
  barPercent: { fontSize: 12, color: '#333', fontWeight: '700' },
  barLabel: { fontSize: 12, color: '#666' },

  preferenceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  preferenceBarBg: { flex: 1, height: 10, backgroundColor: '#EEF2F7', borderRadius: 6 },
  preferenceBarFill: { height: 10, backgroundColor: '#9B59B6', borderRadius: 6 },
  preferenceScore: { width: 60, textAlign: 'right', fontSize: 14, fontWeight: '700', color: '#333' },
  preferenceHint: { marginTop: 6, fontSize: 12, color: '#777' },

  missionRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  missionBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderWidth: 1, borderColor: '#E9ECEF', borderRadius: 14, paddingHorizontal: 10, paddingVertical: 6, gap: 6 },
  missionText: { fontSize: 12, color: '#555', fontWeight: '600' },

  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  photoContainer: { width: '31%' },
  photoThumb: { width: '100%', aspectRatio: 1, borderRadius: 8, backgroundColor: '#F0F0F0' },

  buyDesc: { fontSize: 12, color: '#666', lineHeight: 18, marginBottom: 10 },
  buyButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#4A90E2', paddingVertical: 12, borderRadius: 10 },
  buyButtonText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  sectionHead: { fontSize: 13, fontWeight: '700', color: '#333', marginTop: 4 },
  paragraph: { fontSize: 12, color: '#444' },
  bullet: { fontSize: 12, color: '#444' },
  caption: { fontSize: 11, color: '#777' },
});


