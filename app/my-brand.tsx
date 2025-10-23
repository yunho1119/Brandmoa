import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { usePoints, ActivityRecord } from './_contexts/PointContext';
import BottomNavigation from './components/BottomNavigation';
import { useFocusEffect } from 'expo-router';
import { CapturesRepo, CaptureRow } from '../lib/db/sqlite';

export default function MyBrandScreen() {
  const [captures, setCaptures] = useState<CaptureRow[]>([]);

  const loadCaptures = useCallback(async () => {
    try {
      const rows = await CapturesRepo.listRecent(300);
      // 시뮬레이션 데이터 필터링 (simulation:// 제외)
      const realCaptures = rows.filter(r => !r.uri.startsWith('simulation://'));
      setCaptures(realCaptures);
    } catch (e) {
      console.warn('my-brand 캡처 로드 오류:', e);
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
  const { completedMissions, getRecentActivities, recentActivities } = usePoints();
  const [showFollowedAll, setShowFollowedAll] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [activityLimit, setActivityLimit] = useState(3);

  // 디버깅: 활동 기록 확인
  useEffect(() => {
    console.log('🔍 my-brand 활동 기록:', { 
      총개수: recentActivities.length,
      표시개수: getRecentActivities(activityLimit).length,
      활동목록: recentActivities.slice(0, 3).map(a => ({ 제목: a.title, 포인트: a.points }))
    });
  }, [recentActivities, activityLimit]);

  const myBrands = [
    { id: 1, name: 'Nike', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/2560px-Logo_NIKE.svg.png', category: 'Sports' },
    { id: 2, name: 'Apple', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1920px-Apple_logo_black.svg.png', category: 'Tech' },
    { id: 3, name: 'Adidas', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png', category: 'Sports' },
    { id: 4, name: 'Starbucks', logoUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png', category: 'Food' },
    { id: 5, name: 'Chanel', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Chanel_logo.svg/2560px-Chanel_logo.svg.png', category: 'Beauty' },
    { id: 6, name: 'BMW', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/2048px-BMW.svg.png', category: 'Automotive' },
    { id: 7, name: 'Samsung', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png', category: 'Electronics' },
    { id: 8, name: 'Louis Vuitton', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Louis_Vuitton_logo_and_wordmark.svg/2560px-Louis_Vuitton_logo_and_wordmark.svg.png', category: 'Luxury' },
  ];

  const brandToPhotos = useMemo(() => {
    const map: Record<string, { count: number; photos: any[]; categories: Record<string, number> }> = {};
    // DB 기반 집계만 사용 (단일 source of truth)
    captures.forEach((c) => {
      const brand = c.brand || '기타';
      if (!map[brand]) map[brand] = { count: 0, photos: [], categories: {} };
      map[brand].count += 1;
      map[brand].photos.push({ imageUri: c.uri, brand: c.brand, category: c.category, timestamp: c.createdAt });
      const cat = c.category || '기타';
      map[brand].categories[cat] = (map[brand].categories[cat] || 0) + 1;
    });
    return map;
  }, [captures]);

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
        <Text style={styles.headerTitle}>나의 브랜드</Text>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={() => router.push('/my-brand-settings')}
        >
          <Text style={styles.dnaButtonText}>DNA</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 내가 찍은 브랜드 섹션 */}
        <View style={styles.capturedBrandSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleWithIcon}>
              <Ionicons name="camera" size={20} color="#FF6B00" />
              <Text style={styles.sectionTitle}>내가 찍은 브랜드</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/brand-gallery')}>
              <Text style={styles.seeAllText}>전체보기</Text>
            </TouchableOpacity>
          </View>
          
          {/* 미리보기 이미지들 (3개만 표시) */}
          <View style={styles.capturedPreview}>
            <TouchableOpacity style={styles.capturedItem}>
              <View style={styles.capturedImageContainer}>
                <Text style={styles.capturedImagePlaceholder}>📱</Text>
              </View>
              <Text style={styles.capturedBrandName}>클리오</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.capturedItem}>
              <View style={styles.capturedImageContainer}>
                <Text style={styles.capturedImagePlaceholder}>🧴</Text>
              </View>
              <Text style={styles.capturedBrandName}>디프티크</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.capturedItem}>
              <View style={styles.capturedImageContainer}>
                <Text style={styles.capturedImagePlaceholder}>☕</Text>
              </View>
              <Text style={styles.capturedBrandName}>커피기계</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 브랜드 리스트 */}
        <View style={styles.brandSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>내가 팔로우한 브랜드</Text>
            <TouchableOpacity onPress={() => router.push('/followed-brands' as any)}>
              <Text style={styles.seeAllText}>전체보기</Text>
            </TouchableOpacity>
          </View>

          {/* 원형 아바타 스타일 브랜드 리스트 */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandScrollView}>
            <View style={styles.brandRow}>
              {myBrands.map((brand) => (
                <TouchableOpacity key={brand.id} style={styles.brandAvatar} onPress={() => { /* no-op: 상세는 전체보기에서만 이동 */ }}>
                  <View style={[styles.avatarContainer, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0' }]}>
                    <Image 
                      source={{ uri: brand.logoUrl }} 
                      style={styles.avatarLogoImage}
                      resizeMode="contain"
                    />
                    
                    {/* 팔로잉 상태 표시 */}
                    <View style={styles.followingBadge}>
                      <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                    </View>
                  </View>
                  <Text style={styles.avatarBrandName} numberOfLines={1}>{brand.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 내가 팔로우한 브랜드 전체보기 모달 */}
        <Modal visible={showFollowedAll} transparent animationType="fade" onRequestClose={() => setShowFollowedAll(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>팔로우한 브랜드</Text>
                <TouchableOpacity onPress={() => setShowFollowedAll(false)}>
                  <Ionicons name="close" size={22} color="#333" />
                </TouchableOpacity>
              </View>
              <ScrollView>
                <View style={styles.gridContainer}>
                  {myBrands.map((b) => (
                    <TouchableOpacity key={b.id} style={styles.gridItem} onPress={() => { setSelectedBrand(b.name); setShowFollowedAll(false); }}>
                      <View style={[styles.gridAvatar, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0' }]}>
                        <Image 
                          source={{ uri: b.logoUrl }} 
                          style={styles.gridLogoImage}
                          resizeMode="contain"
                        />
                      </View>
                      <Text style={styles.gridName} numberOfLines={1}>{b.name}</Text>
                      <Text style={styles.gridMeta}>
                        사진 {brandToPhotos[b.name]?.count || 0}장
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* 브랜드 상세 모달 (샘플 데이터 반영 + 카메라 아이콘) */}
        <Modal visible={!!selectedBrand} transparent animationType="slide" onRequestClose={() => setSelectedBrand(null)}>
          <View style={styles.detailOverlay}>
            <View style={styles.detailContent}>
              <View style={styles.modalHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.modalTitle}>{selectedBrand}</Text>
                  <TouchableOpacity onPress={() => router.push({ pathname: '/camera', params: { brandName: selectedBrand, brandPoints: 50 } } as any)}>
                    <Ionicons name="camera" size={20} color="#4A90E2" />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => setSelectedBrand(null)}>
                  <Ionicons name="close" size={22} color="#333" />
                </TouchableOpacity>
              </View>
              <ScrollView>
                <View style={styles.detailStats}> 
                  <View style={styles.detailStatBox}>
                    <Text style={styles.detailStatNum}>{Math.max(brandToPhotos[selectedBrand || '']?.count || 0, 8)}</Text>
                    <Text style={styles.detailStatLabel}>촬영 사진</Text>
                  </View>
                  <View style={styles.detailStatBox}>
                    <Text style={styles.detailStatNum}>{Math.max(completedMissions.length, 5)}</Text>
                    <Text style={styles.detailStatLabel}>미션 진행</Text>
                  </View>
                </View>

                {/* 카테고리 분포 */}
                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>카테고리 분포</Text>
                  <View style={styles.chipsRow}>
                    {(
                      Object.entries(brandToPhotos[selectedBrand || '']?.categories || {}).length
                        ? Object.entries(brandToPhotos[selectedBrand || '']?.categories || {})
                        : [['스니커즈', 5], ['커피', 3], ['액세서리', 2]]
                    ).map(([cat, cnt]) => (
                      <View key={cat as string} style={styles.chip}><Text style={styles.chipText}>{cat} {cnt}</Text></View>
                    ))}
                  </View>
                </View>

                {/* 사진 썸네일 */}
                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>촬영 사진</Text>
                  <View style={styles.photoGrid}>
                    {(
                      (brandToPhotos[selectedBrand || '']?.photos || []).length
                        ? brandToPhotos[selectedBrand || '']?.photos || []
                        : [
                            { imageUri: 'https://picsum.photos/seed/brand1/200' },
                            { imageUri: 'https://picsum.photos/seed/brand2/200' },
                            { imageUri: 'https://picsum.photos/seed/brand3/200' },
                            { imageUri: 'https://picsum.photos/seed/brand4/200' },
                          ]
                    ).map((p: any, i: number) => (
                      <Image key={i} source={{ uri: p.imageUri }} style={styles.photoThumb} />
                    ))}
                  </View>
                </View>

                {/* 미션 요약 */}
                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>미션 진행 요약</Text>
                  <View style={styles.missionSummary}>
                    <View style={styles.missionBadge}><Ionicons name="flash" size={14} color="#FF6B00" /><Text style={styles.missionBadgeText}>브랜드 사진 미션</Text></View>
                    <View style={styles.missionBadge}><Ionicons name="list" size={14} color="#4A90E2" /><Text style={styles.missionBadgeText}>일일/주간 미션 {Math.max(completedMissions.length, 7)}회</Text></View>
                  </View>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* 최근 활동 - 타임라인 + 그룹화 */}
        <View style={styles.activitySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>최근 활동</Text>
          </View>
          
          {(() => {
            const allActivities = getRecentActivities(100);
            
            if (allActivities.length === 0) {
              return (
                <View style={styles.emptyActivity}>
                  <Text style={styles.emptyActivityText}>아직 활동 기록이 없습니다</Text>
                  <Text style={styles.emptyActivitySubtext}>포인트를 획득하면 여기에 표시됩니다</Text>
                </View>
              );
            }

            // 날짜별로 그룹화
            const groupedByDate = allActivities.reduce((groups: any, activity) => {
              const date = new Date(activity.timestamp);
              const today = new Date();
              const yesterday = new Date(today);
              yesterday.setDate(yesterday.getDate() - 1);
              
              let dateKey = '';
              if (date.toDateString() === today.toDateString()) {
                dateKey = '오늘';
              } else if (date.toDateString() === yesterday.toDateString()) {
                dateKey = '어제';
              } else {
                const diffDays = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
                if (diffDays <= 7) {
                  dateKey = `${diffDays}일 전`;
                } else {
                  dateKey = `${date.getMonth() + 1}월 ${date.getDate()}일`;
                }
              }
              
              if (!groups[dateKey]) groups[dateKey] = [];
              groups[dateKey].push(activity);
              return groups;
            }, {});

            // 같은 타입 활동 그룹화
            const groupActivities = (activities: ActivityRecord[]) => {
              const grouped: any[] = [];
              const typeGroups: Record<string, ActivityRecord[]> = {};
              
              activities.forEach(activity => {
                const key = `${activity.type}_${activity.title}`;
                if (!typeGroups[key]) typeGroups[key] = [];
                typeGroups[key].push(activity);
              });
              
              Object.values(typeGroups).forEach(group => {
                if (group.length > 1) {
                  const totalPoints = group.reduce((sum, a) => sum + a.points, 0);
                  grouped.push({
                    ...group[0],
                    count: group.length,
                    totalPoints,
                    isGrouped: true,
                  });
                } else {
                  grouped.push({ ...group[0], isGrouped: false });
                }
              });
              
              return grouped;
            };

            const getIconColor = (icon: string) => {
              switch (icon) {
                case 'star': return '#FFD700';
                case 'camera': return '#4A90E2';
                case 'checkmark-circle': return '#4CAF50';
                case 'heart': return '#FF6B9D';
                case 'play-circle': return '#FF9500';
                default: return '#666';
              }
            };

            const displayedDates = Object.keys(groupedByDate).slice(0, activityLimit === 3 ? 1 : 10);

            return (
              <>
                {displayedDates.map((dateKey) => (
                  <View key={dateKey} style={styles.timelineSection}>
                    <View style={styles.dateHeader}>
                      <View style={styles.dateBadge}>
                        <Text style={styles.dateText}>{dateKey}</Text>
                      </View>
                      <View style={styles.dateLine} />
                    </View>
                    
                    {groupActivities(groupedByDate[dateKey]).map((activity: any, index: number) => (
                      <View key={`${activity.id}-${index}`} style={styles.timelineItem}>
                        <View style={styles.timelineDot}>
                          <View style={[styles.dot, { backgroundColor: getIconColor(activity.icon) }]} />
                        </View>
                        <View style={styles.timelineCard}>
                          <View style={styles.timelineCardHeader}>
                            <Ionicons name={activity.icon as any} size={18} color={getIconColor(activity.icon)} />
                            <Text style={styles.timelineTitle}>
                              {activity.isGrouped ? `${activity.title} (${activity.count}회)` : activity.title}
                            </Text>
                          </View>
                          <Text style={styles.timelinePoints}>
                            +{activity.isGrouped ? activity.totalPoints : activity.points}P
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>
                ))}
                
                {Object.keys(groupedByDate).length > 1 && (
                  <TouchableOpacity 
                    style={styles.viewMoreButton}
                    onPress={() => setActivityLimit(prev => prev === 3 ? 100 : 3)}
                  >
                    <Text style={styles.viewMoreText}>
                      {activityLimit === 3 ? `더보기 (${Object.keys(groupedByDate).length - 1}일 더)` : '접기'}
                    </Text>
                    <Ionicons 
                      name={activityLimit === 3 ? "chevron-down" : "chevron-up"} 
                      size={16} 
                      color="#4A90E2" 
                    />
                  </TouchableOpacity>
                )}
              </>
            );
          })()}
        </View>

        {/* 나의 브아 AI 분석 */}
        <View style={styles.aiAnalysisSection}>
         
          
          {/* 통합 AI 분석 메인 카드 */}
          <TouchableOpacity 
            style={styles.unifiedAnalysisCard}
            onPress={() => router.push('/my-brand-dna' as any)}
          >
            <View style={styles.cardGradientBg}>
              <View style={styles.analysisCardHeader}>
                <View style={styles.analysisIconContainer}>
                  <View style={styles.analysisIconWrapper}>
                    <Ionicons name="trending-up" size={20} color="#4A90E2" />
                  </View>
                  <View style={[styles.analysisIconWrapper, styles.heartIconWrapper]}>
                    <Ionicons name="heart" size={20} color="#FF6B9D" />
                  </View>
                </View>
                <View style={styles.aiChip}>
                  <Ionicons name="logo-android" size={12} color="#FFFFFF" />
                  <Text style={styles.aiChipText}>AI</Text>
                </View>
              </View>
              
              <Text style={styles.unifiedAnalysisTitle}>나의 브랜드 DNA 분석</Text>
              <Text style={styles.unifiedAnalysisSubtitle}>가격 성향 × 브랜드 성향 종합 리포트</Text>
              
              <View style={styles.analysisPreview}>
                <View style={styles.previewItem}>
                  <View style={styles.previewIcon}>
                    <Ionicons name="bar-chart" size={16} color="#4A90E2" />
                  </View>
                  <View style={styles.previewContent}>
                    <Text style={styles.previewLabel}>가격 성향</Text>
                    <Text style={styles.previewValue}>스마트 소비형 (78점)</Text>
                  </View>
                </View>
                
                <View style={styles.previewDivider} />
                
                <View style={styles.previewItem}>
                  <View style={styles.previewIcon}>
                    <Ionicons name="heart" size={16} color="#FF6B9D" />
                  </View>
                  <View style={styles.previewContent}>
                    <Text style={styles.previewLabel}>브랜드 성향</Text>
                    <Text style={styles.previewValue}>트렌디 라이프 (85점)</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.analysisFeatures}>
                <View style={styles.featureTag}>
                  <Ionicons name="eye" size={12} color="#666" />
                  <Text style={styles.featureText}>개인 맞춤 추천</Text>
                </View>
                <View style={styles.featureTag}>
                  <Ionicons name="stats-chart" size={12} color="#666" />
                  <Text style={styles.featureText}>트렌드 분석</Text>
                </View>
                <View style={styles.featureTag}>
                  <Ionicons name="people" size={12} color="#666" />
                  <Text style={styles.featureText}>또래 비교</Text>
                </View>
              </View>
              
              <View style={styles.analysisFooter}>
                <Text style={styles.analysisFooterText}>상세 분석 결과 보기</Text>
                <Ionicons name="chevron-forward" size={16} color="#4A90E2" />
              </View>
            </View>
          </TouchableOpacity>

          {/* 추가 AI 기능들 */}
          <View style={styles.additionalFeatures}>
            <TouchableOpacity 
              style={styles.miniFeatureCard}
              onPress={() => router.push('/trending-products')}
            >
              <View style={styles.miniFeatureIcon}>
                <Ionicons name="flash" size={18} color="#FF6B00" />
              </View>
              <Text style={styles.miniFeatureTitle}>실시간 브랜드 추천</Text>
              <Text style={styles.miniFeatureDesc}>지금 나에게 딱 맞는 브랜드</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.miniFeatureCard}
              onPress={() => router.push('/brand-compatibility')}
            >
              <View style={styles.miniFeatureIcon}>
                <Ionicons name="trophy" size={18} color="#FFD700" />
              </View>
              <Text style={styles.miniFeatureTitle}>브랜드 궁합도</Text>
              <Text style={styles.miniFeatureDesc}>나와 비슷한 취향의 브아들</Text>
            </TouchableOpacity>
          </View>

          {/* 다른 브아들의 성향보러 가기 */}
          <TouchableOpacity style={styles.othersButton}>
            <Ionicons name="people-circle" size={20} color="#4A90E2" />
            <Text style={styles.othersButtonText}>다른 브아들의 성향보러 가기</Text>
            <Ionicons name="chevron-forward" size={20} color="#4A90E2" />
          </TouchableOpacity>
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>



      {/* 하단 네비게이션 */}
      <BottomNavigation activeTab="mybrand" />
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
  settingsButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dnaButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  brandSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  capturedBrandSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  capturedPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  capturedItem: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  capturedImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: '#E9ECEF',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  capturedImagePlaceholder: {
    fontSize: 32,
  },
  capturedBrandName: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
  seeAllText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  brandScrollView: {
    marginTop: 16,
  },
  brandRow: {
    flexDirection: 'row',
    paddingHorizontal: 4,
    gap: 16,
  },
  brandAvatar: {
    alignItems: 'center',
    width: 80,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarLogoText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  followingBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarBrandName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    maxWidth: 70,
  },
  activitySection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  timelineSection: {
    marginTop: 16,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateBadge: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dateLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
    marginLeft: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  timelineDot: {
    width: 32,
    alignItems: 'center',
    paddingTop: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  timelineCard: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    marginLeft: 8,
  },
  timelineCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  timelinePoints: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginLeft: 8,
  },
  emptyActivity: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyActivityText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  emptyActivitySubtext: {
    fontSize: 12,
    color: '#CCC',
  },
  viewMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  viewMoreText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
    marginRight: 4,
  },
  aiAnalysisSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // 통합 AI 분석 카드 스타일
  unifiedAnalysisCard: {
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  cardGradientBg: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8F4FD',
  },
  analysisCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  analysisIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  analysisIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  heartIconWrapper: {
    backgroundColor: '#FFF0F5',
  },
  aiChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  aiChipText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  unifiedAnalysisTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  unifiedAnalysisSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  analysisPreview: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  previewIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  previewContent: {
    flex: 1,
  },
  previewLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  previewValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  previewDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  analysisFeatures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 8,
  },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  featureText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500',
  },
  analysisFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  analysisFooterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
    marginRight: 4,
  },
  // 추가 AI 기능들
  additionalFeatures: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  miniFeatureCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  miniFeatureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  miniFeatureTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  miniFeatureDesc: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    lineHeight: 14,
  },
  // 기존 스타일 유지 (analysisGrid 등은 제거됨)
  othersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  othersButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4A90E2',
    marginHorizontal: 8,
  },
  bottomSpacing: {
    height: 100,
  },

  // 모달 및 상세 스타일
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '31%',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  gridAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarLogoImage: {
    width: 50,
    height: 50,
  },
  gridLogoImage: {
    width: 40,
    height: 40,
  },
  gridName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  gridMeta: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  detailOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  detailContent: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  detailStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  detailStatBox: {
    alignItems: 'center',
  },
  detailStatNum: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A90E2',
  },
  detailStatLabel: {
    fontSize: 12,
    color: '#666',
  },
  detailSection: {
    marginTop: 12,
  },
  detailSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#EEF5FF',
    borderColor: '#D6E8FF',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 11,
    color: '#356AC3',
    fontWeight: '600',
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  photoThumb: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
  },
  missionSummary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  missionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderColor: '#E9ECEF',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  missionBadgeText: {
    fontSize: 11,
    color: '#555',
    fontWeight: '600',
  },
  detailEmpty: {
    fontSize: 12,
    color: '#999',
  },
});
