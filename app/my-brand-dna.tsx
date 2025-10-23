import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
// SVG 의존성 제거: 순수 View 기반 시각화로 대체
import { usePoints } from './_contexts/PointContext';

const { width } = Dimensions.get('window');

interface BrandTendency {
  name: string;
  value: number;
  color: string;
}

interface RecommendedBrand {
  id: string;
  name: string;
  category: string;
  matchScore: number;
  image: string;
}

export default function MyBrandDNA() {
  const router = useRouter();
  const {} = usePoints();
  
  // MBTI 상태
  const [mbti, setMbti] = useState('ENFP');
  const [showMbtiModal, setShowMbtiModal] = useState(false);
  const [newMbti, setNewMbti] = useState('');

  // 가격 성향 분석 상태
  const [showPriceDetails, setShowPriceDetails] = useState(false);

  // 추천 브랜드 상태
  const [recommendedBrands, setRecommendedBrands] = useState<RecommendedBrand[]>([
    { id: '1', name: '나이키', category: '스포츠', matchScore: 95, image: '👟' },
    { id: '2', name: '스타벅스', category: '카페', matchScore: 88, image: '☕' },
    { id: '3', name: '유니클로', category: '패션', matchScore: 82, image: '👕' },
    { id: '4', name: '아이폰', category: '전자제품', matchScore: 90, image: '📱' },
  ]);

  // 카테고리 집중도 (예시 데이터)
  const categoryFocus = [
    { name: '스포츠', percent: 42, color: '#1E62D0', outer: '#DCE6F9' },
    { name: '카페', percent: 33, color: '#1B9E4B', outer: '#D6F3E3' },
    { name: '패션', percent: 25, color: '#E53935', outer: '#F9D9D8' },
  ];

  // 컬러/스타일 팔레트 (예시 데이터)
  const stylePalette = [
    { name: '네이비', color: '#1F3A93' },
    { name: '화이트', color: '#FFFFFF', border: '#E5E5E5' },
    { name: '라이트그레이', color: '#DDE3EA' },
    { name: '민트', color: '#42C2A8' },
    { name: '코랄', color: '#FF7F7F' },
  ];

  // 브랜드 성향 오각형 데이터 (동적 반영)
  const [brandTendencies, setBrandTendencies] = useState<BrandTendency[]>([
    { name: '트렌디', value: 85, color: '#FF6B6B' },
    { name: '실용성', value: 70, color: '#4ECDC4' },
    { name: '가성비', value: 60, color: '#45B7D1' },
    { name: '브랜드', value: 90, color: '#96CEB4' },
    { name: '디자인', value: 75, color: '#FFEAA7' },
  ]);

  const randomizeTendencies = () => {
    setBrandTendencies(prev => prev.map(t => ({
      ...t,
      value: Math.max(40, Math.min(95, Math.round(t.value + (Math.random() * 30 - 15))))
    })));
  };

  // 꾸준히 이용중인 브랜드
  const regularBrands = [
    { name: '스타벅스', frequency: 15, category: '카페' },
    { name: '나이키', frequency: 8, category: '스포츠' },
    { name: '유니클로', frequency: 6, category: '패션' },
    { name: '맥도날드', frequency: 12, category: '패스트푸드' },
  ];

  // 자주 지출하는 상품들
  const frequentPurchases = [
    { item: '아메리카노', price: '4,500원', brand: '스타벅스', date: '2024.01.15' },
    { item: '에어포스', price: '129,000원', brand: '나이키', date: '2024.01.10' },
    { item: '기본 티셔츠', price: '9,900원', brand: '유니클로', date: '2024.01.08' },
    { item: '빅맥 세트', price: '6,500원', brand: '맥도날드', date: '2024.01.05' },
    { item: '라떼', price: '5,000원', brand: '스타벅스', date: '2024.01.03' },
  ];

  const handleMbtiUpdate = () => {
    if (newMbti.length === 4) {
      setMbti(newMbti.toUpperCase());
      setShowMbtiModal(false);
      setNewMbti('');
      Alert.alert('MBTI 업데이트 완료!', `${newMbti.toUpperCase()}로 변경되었습니다.`);
    } else {
      Alert.alert('오류', 'MBTI는 4글자로 입력해주세요.');
    }
  };

  const refreshRecommendedBrands = () => {
    const newBrands = [
      { id: '5', name: '아디다스', category: '스포츠', matchScore: 87, image: '👟' },
      { id: '6', name: '투썸플레이스', category: '카페', matchScore: 85, image: '☕' },
      { id: '7', name: '자라', category: '패션', matchScore: 80, image: '👗' },
      { id: '8', name: '삼성', category: '전자제품', matchScore: 88, image: '📱' },
    ];
    setRecommendedBrands(newBrands);
    Alert.alert('새로운 추천!', '추천 브랜드가 업데이트되었습니다!');
  };

  // MBTI, 추천브랜드 갱신 시 오각형 수치도 자연스럽게 변형되도록 처리
  useEffect(() => {
    setBrandTendencies(prev => prev.map(t => ({
      ...t,
      value: Math.max(40, Math.min(95, Math.round(t.value + (Math.random() * 10 - 5))))
    })));
  }, [mbti, recommendedBrands]);

  const renderPentagonGraph = () => {
    const graphSize = 240;
    const containerWidth = 240;
    const centerX = containerWidth / 2;
    const centerY = graphSize / 2;
    const radius = 90;

    const points = brandTendencies.map((tendency, index) => {
      const angle = (index * 72 - 90) * (Math.PI / 180);
      const x = centerX + Math.cos(angle) * (radius * tendency.value / 100);
      const y = centerY + Math.sin(angle) * (radius * tendency.value / 100);
      return { x, y, name: tendency.name, value: tendency.value, color: tendency.color };
    });

    return (
      <View style={styles.pentagonContainer}>
        <View style={[styles.pentagonGraph, { width: containerWidth, height: graphSize }] }>
          {/* 배경 오각형 격자 (연한 라인) */}
          {[20, 40, 60, 80, 100].map((level) => {
            const r = (radius * level) / 100;
            const pts = brandTendencies.map((_, i) => {
              const a = (i * 72 - 90) * (Math.PI / 180);
              const x = centerX + Math.cos(a) * r;
              const y = centerY + Math.sin(a) * r;
              return { x, y };
            });
            return pts.map((p, i) => {
              const n = pts[(i + 1) % pts.length];
              const left = Math.min(p.x, n.x);
              const top = Math.min(p.y, n.y);
              const width = Math.max(1, Math.hypot(n.x - p.x, n.y - p.y));
              const angleDeg = (Math.atan2(n.y - p.y, n.x - p.x) * 180) / Math.PI;
              return (
                <View
                  key={`grid-${level}-${i}`}
                  style={{
                    position: 'absolute',
                    left,
                    top,
                    width,
                    height: 1,
                    backgroundColor: '#EAEFF5',
                    transform: [
                      { translateX: -(width - Math.abs(n.x - p.x)) / 2 },
                      { translateY: -(1 - Math.abs(n.y - p.y)) / 2 },
                      { rotate: `${angleDeg}deg` },
                    ],
                  }}
                />
              );
            });
          })}

          <View style={styles.pentagonArea}>
            {/* 점 렌더 */}
            {points.map((p, idx) => (
              <View key={`pt-${idx}`} style={[styles.point, { left: p.x - 4, top: p.y - 4, backgroundColor: '#2F6BCE' }]} />
            ))}
            {/* 라벨/값 */}
            {points.map((p, idx) => (
              <React.Fragment key={`lb-${idx}`}>
                <Text style={[styles.pointLabel, { left: p.x - 20, top: p.y + 10 }]}>{p.name}</Text>
                <Text style={[styles.pointValue, { left: p.x - 10, top: p.y - 20 }]}>{p.value}%</Text>
              </React.Fragment>
            ))}
            {/* 오각형 연결선 */}
            {points.map((p, idx) => {
              const next = points[(idx + 1) % points.length];
              const left = Math.min(p.x, next.x);
              const top = Math.min(p.y, next.y);
              const width = Math.max(2, Math.hypot(next.x - p.x, next.y - p.y));
              const angleDeg = (Math.atan2(next.y - p.y, next.x - p.x) * 180) / Math.PI;
              return (
                <View
                  key={`ln-${idx}`}
                  style={{
                    position: 'absolute',
                    left,
                    top,
                    width,
                    height: 2,
                    backgroundColor: '#2F6BCE',
                    transform: [
                      { translateX: -(width - Math.abs(next.x - p.x)) / 2 },
                      { translateY: -(2 - Math.abs(next.y - p.y)) / 2 },
                      { rotate: `${angleDeg}deg` },
                    ],
                  }}
                />
              );
            })}
          </View>
        </View>
        {/* 재분석 버튼 제거 */}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>나의 브랜드 DNA 분석</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* MBTI 성향 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>MBTI 성향</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setShowMbtiModal(true)}
            >
              <Text style={styles.editButtonText}>수정</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.mbtiCard}>
            <Text style={styles.mbtiType}>{mbti}</Text>
            <Text style={styles.mbtiDescription} numberOfLines={1} ellipsizeMode="clip">
              내 쇼핑 DNA 기반 제품/브랜드 선호 분석
            </Text>
            <View style={styles.mbtiTraitsRow}>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>선호 카테고리: 스포츠·카페</Text></View>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>가격 민감도: 중</Text></View>
            </View>
            <View style={styles.mbtiTraitsRow}>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>구매 트리거: 디자인/리뷰</Text></View>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>브랜드 충성: 높음</Text></View>
            </View>
            <View style={styles.mbtiTraitsRow}>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>쇼핑 속도: 빠른 의사결정</Text></View>
              <View style={styles.mbtiTraitChip}><Text style={styles.mbtiTraitText}>환불/교환: 낮음</Text></View>
            </View>
          </View>
        </View>

        {/* 가격 성향 분석 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>가격 성향 분석</Text>
          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>자주 지출 금액대</Text>
              <TouchableOpacity
                style={styles.priceButton}
                onPress={() => setShowPriceDetails(!showPriceDetails)}
              >
                <Text style={styles.priceButtonText}>
                  {showPriceDetails ? '접기' : '자세히 보기'}
                </Text>
                <Ionicons
                  name={showPriceDetails ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#666"
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.priceRange}>5,000원 - 15,000원</Text>
            
            {showPriceDetails && (
              <View style={styles.priceDetails}>
                <Text style={styles.detailsTitle}>상세 지출 내역</Text>
                {frequentPurchases.map((purchase, index) => (
                  <View key={index} style={styles.purchaseItem}>
                    <View style={styles.purchaseInfo}>
                      <Text style={styles.purchaseName}>{purchase.item}</Text>
                      <Text style={styles.purchaseBrand}>{purchase.brand}</Text>
                    </View>
                    <View style={styles.purchaseRight}>
                      <Text style={styles.purchasePrice}>{purchase.price}</Text>
                      <Text style={styles.purchaseDate}>{purchase.date}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* 브랜드 성향 오각형 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>브랜드 성향 오각형</Text>
          {renderPentagonGraph()}
          <TouchableOpacity style={styles.reanalyseButton} onPress={randomizeTendencies}>
            <Ionicons name="refresh" size={16} color="#4A90E2" />
            <Text style={styles.reanalyseText}>재분석</Text>
          </TouchableOpacity>
        </View>

        {/* 브랜드 DNA 전용 위젯 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>브랜드 DNA 위젯</Text>
          <View style={styles.widgetRow}>
            <View style={styles.widgetCard}>
              <Text style={styles.widgetTitle}>오늘의 찰떡 브랜드</Text>
              <View style={styles.badgeRow}>
                {['나이키','아디다스','자라','스타벅스','삼성','유니클로'].map((b, i) => (
                  <Text key={i} style={styles.widgetBadge}>{b}</Text>
                ))}
              </View>
              <Text style={styles.widgetDesc}>오늘 당신과 가장 잘 맞는 6개 브랜드</Text>
            </View>
          </View>
        </View>

        {/* 카테고리 집중도: 수직 막대그래프 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>카테고리 집중도</Text>
          <View style={styles.barRow}>
            {categoryFocus.map((c, idx) => (
              <View key={idx} style={styles.barItem}>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { height: `${c.percent}%`, backgroundColor: c.color }]} />
                </View>
                <Text style={styles.barPercent}>{c.percent}%</Text>
                <Text style={styles.barLabel}>{c.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 컬러/스타일 팔레트 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>컬러/스타일 팔레트</Text>
          <View style={styles.paletteRow}>
            {stylePalette.map((s, i) => (
              <View key={i} style={[styles.swatch, { backgroundColor: s.color, borderColor: s.border || 'transparent', borderWidth: s.border ? 1 : 0 }]} />
            ))}
          </View>
          <Text style={styles.paletteHint}>최근 촬영/관심 제품에서 많이 등장한 색감 기반</Text>
        </View>

        {/* 내게 딱 맞는 통합 추천 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>내게 딱 맞는 통합 추천</Text>
          <View style={styles.recommendationCard}>
            <Text style={styles.recommendationText}>
              🎯 <Text style={styles.highlight}>트렌디한 스포츠 브랜드</Text>와 
              <Text style={styles.highlight}> 프리미엄 카페</Text>를 선호하는 당신!
            </Text>
            <Text style={styles.recommendationSubtext}>
              브랜드 가치를 중시하며 디자인과 품질을 모두 추구하는 스타일입니다.
            </Text>
          </View>
        </View>

        {/* 꾸준히 이용중인 브랜드 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>꾸준히 이용중인 브랜드</Text>
          {regularBrands.map((brand, index) => (
            <View key={index} style={styles.regularBrandItem}>
              <View style={styles.brandInfo}>
                <Text style={styles.brandName}>{brand.name}</Text>
                <Text style={styles.brandCategory}>{brand.category}</Text>
              </View>
              <View style={styles.frequencyInfo}>
                <Text style={styles.frequencyText}>이번 달 {brand.frequency}회</Text>
                <View style={styles.frequencyBar}>
                  <View
                    style={[
                      styles.frequencyFill,
                      { width: `${(brand.frequency / 15) * 100}%` }
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* 추천 브랜드 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>추천 브랜드</Text>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={refreshRecommendedBrands}
            >
              <Ionicons name="refresh" size={16} color="#4A90E2" />
              <Text style={styles.refreshButtonText}>새로고침</Text>
            </TouchableOpacity>
          </View>
          {recommendedBrands.map((brand) => (
            <View key={brand.id} style={styles.recommendedBrandItem}>
              <Text style={styles.brandEmoji}>{brand.image}</Text>
              <View style={styles.brandDetails}>
                <Text style={styles.recommendedBrandName}>{brand.name}</Text>
                <Text style={styles.recommendedBrandCategory}>{brand.category}</Text>
              </View>
              <View style={styles.matchScore}>
                <Text style={styles.matchScoreText}>{brand.matchScore}%</Text>
                <Text style={styles.matchLabel}>매치</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* MBTI 수정 모달 */}
      <Modal
        visible={showMbtiModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMbtiModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>MBTI 수정</Text>
            <TextInput
              style={styles.mbtiInput}
              placeholder="새로운 MBTI 입력 (예: ENFP)"
              value={newMbti}
              onChangeText={setNewMbti}
              maxLength={4}
              autoCapitalize="characters"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowMbtiModal(false)}
              >
                <Text style={styles.cancelButtonText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleMbtiUpdate}
              >
                <Text style={styles.confirmButtonText}>확인</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  editButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  mbtiCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mbtiType: {
    fontSize: 32,
    fontWeight: '700',
    color: '#8E44AD',
    textAlign: 'center',
    marginBottom: 8,
  },
  mbtiDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  mbtiTraitsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  mbtiTraitChip: {
    backgroundColor: '#F2F6FF',
    borderWidth: 1,
    borderColor: '#E3EDFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  mbtiTraitText: {
    fontSize: 12,
    color: '#356AC3',
    fontWeight: '500',
  },
  priceCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  priceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  priceButtonText: {
    fontSize: 12,
    color: '#666',
  },
  priceRange: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A90E2',
  },
  priceDetails: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  purchaseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  purchaseBrand: {
    fontSize: 12,
    color: '#666',
  },
  purchaseRight: {
    alignItems: 'flex-end',
  },
  purchasePrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  purchaseDate: {
    fontSize: 12,
    color: '#999',
  },
  pentagonContainer: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pentagonGraph: {
    width: 240,
    height: 240,
    position: 'relative',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCircle: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  pentagonArea: {
    position: 'absolute',
    width: 240,
    height: 240,
  },
  point: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pointLabel: {
    position: 'absolute',
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    width: 40,
  },
  pointValue: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    width: 20,
  },
  pointLabelCenter: {
    textAlign: 'center',
    fontSize: 10,
    color: '#666',
  },
  reanalyseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F7FAFF',
    borderWidth: 1,
    borderColor: '#E6F0FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 12,
  },
  reanalyseText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '600',
  },
  recommendationCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 8,
  },
  highlight: {
    fontWeight: '600',
    color: '#4A90E2',
  },
  recommendationSubtext: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  widgetRow: {
    flexDirection: 'row',
    gap: 12,
  },
  widgetCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  widgetTitle: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    marginBottom: 8,
  },
  widgetBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F8FF',
    borderColor: '#CFE5FF',
    borderWidth: 1,
    color: '#2B6CB0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    fontWeight: '700',
    marginBottom: 8,
    marginRight: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  widgetDesc: {
    fontSize: 12,
    color: '#666',
  },
  progressWrap: {
    marginVertical: 6,
  },
  progressBg: {
    height: 8,
    backgroundColor: '#E8EEF7',
    borderRadius: 4,
  },
  progressFg: {
    height: 8,
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  progressLabel: {
    marginTop: 6,
    fontSize: 12,
    color: '#4A5568',
    fontWeight: '600',
  },
  ringsRow: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
  },
  ringItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringBg: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 10,
    borderColor: '#EEF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  ringFg: {
    position: 'absolute',
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 10,
    borderColor: '#4A90E2',
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  ringPercent: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -14 }, { translateY: -10 }],
    width: 28,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  ringLabel: {
    marginTop: 8,
    fontSize: 12,
    color: '#666',
  },
  paletteRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  paletteHint: {
    marginTop: 8,
    fontSize: 12,
    color: '#777',
  },
  // 막대그래프 스타일
  barRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    height: 160,
  },
  barItem: {
    alignItems: 'center',
    gap: 6,
  },
  barTrack: {
    width: 24,
    height: 100,
    backgroundColor: '#EEF2F7',
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  barPercent: {
    fontSize: 12,
    color: '#333',
    fontWeight: '700',
  },
  barLabel: {
    fontSize: 12,
    color: '#666',
  },
  regularBrandItem: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  brandInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  brandCategory: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  frequencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  frequencyText: {
    fontSize: 12,
    color: '#666',
  },
  frequencyBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E5E5E5',
    borderRadius: 2,
  },
  frequencyFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 2,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  refreshButtonText: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '500',
  },
  recommendedBrandItem: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  brandEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  brandDetails: {
    flex: 1,
  },
  recommendedBrandName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  recommendedBrandCategory: {
    fontSize: 12,
    color: '#666',
  },
  matchScore: {
    alignItems: 'center',
  },
  matchScoreText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A90E2',
  },
  matchLabel: {
    fontSize: 10,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    width: width * 0.8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  mbtiInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
  },
  confirmButton: {
    backgroundColor: '#4A90E2',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  confirmButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
