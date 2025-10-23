import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';
import { useFocusEffect } from 'expo-router';
import { CapturesRepo, CaptureRow } from '../lib/db/sqlite';

export default function PointsDetailScreen() {
  const { currentPoints, completedMissions, recentActivities } = usePoints();
  const [captures, setCaptures] = useState<CaptureRow[]>([]);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllHistory, setShowAllHistory] = useState(false);

  // 디버깅: 활동 기록 확인
  useEffect(() => {
    console.log('🔍 points-detail 활동 기록:', { 
      총개수: recentActivities.length,
      최근5개: recentActivities.slice(0, 5).map(a => ({ 제목: a.title, 포인트: a.points }))
    });
  }, [recentActivities]);

  const loadCaptures = useCallback(async () => {
    try {
      const rows = await CapturesRepo.listRecent(100);
      // 시뮬레이션 데이터 필터링 (simulation:// 제외)
      const realCaptures = rows.filter(r => !r.uri.startsWith('simulation://'));
      setCaptures(realCaptures);
    } catch (e) {
      console.warn('포인트 상세 캡처 로드 오류:', e);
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
  const [categoryStats, setCategoryStats] = useState<{[key: string]: number}>({});

  // 완료된 미션에서 카테고리별 통계 계산
  useEffect(() => {
    const stats: {[key: string]: number} = {
      '음식': 0,
      '패션': 0,
      '뷰티': 0,
      '가전': 0,
      '스포츠': 0,
      '여행': 0,
      '자동차': 0,
      '도서': 0,
    };
    
    completedMissions.forEach((missionId: string) => {
      const category = missionId.split('_')[0];
      if (stats[category] !== undefined) {
        stats[category]++;
      }
    });
    
    setCategoryStats(stats);
  }, [completedMissions]);

  const categories = [
    { name: '음식', icon: 'restaurant', color: '#FF6B6B', total: 5 },
    { name: '패션', icon: 'shirt', color: '#4ECDC4', total: 5 },
    { name: '뷰티', icon: 'flower', color: '#45B7D1', total: 5 },
    { name: '가전', icon: 'tv', color: '#96CEB4', total: 5 },
    { name: '스포츠', icon: 'basketball', color: '#FECA57', total: 5 },
    { name: '여행', icon: 'airplane', color: '#FF9FF3', total: 5 },
    { name: '자동차', icon: 'car', color: '#54A0FF', total: 5 },
    { name: '도서', icon: 'book', color: '#5F27CD', total: 5 },
  ];

  // 실제 촬영한 브랜드 리스트 (고유값)
  const participatedBrands = [...new Set(captures.map(c => c.brand).filter(b => b))];
  const totalCompleted = Object.values(categoryStats).reduce((sum, count) => sum + count, 0);
  const totalMissions = categories.reduce((sum, cat) => sum + cat.total, 0);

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
        <Text style={styles.headerTitle}>포인트 현황</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 총 적립금 정보 */}
        <View style={styles.pointsSummary}>
          <View style={styles.mainPointsCard}>
            <Text style={styles.pointsLabel}>총 적립금</Text>
            <View style={styles.pointsValueContainer}>
              <View style={styles.coinIcon}>
                <Text style={styles.coinText}>₩</Text>
              </View>
              <Text style={styles.pointsValue}>{currentPoints.toLocaleString()}</Text>
            </View>
            <Text style={styles.pointsSubtext}>언제든지 네이버페이로 전환 가능</Text>
          </View>
        </View>

        {/* 미션 완료 현황 요약 */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>📊 나의 활동 요약</Text>
          
          <View style={styles.summaryCards}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              </View>
              <Text style={styles.summaryNumber}>{totalCompleted}</Text>
              <Text style={styles.summaryLabel}>완료한 미션</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Ionicons name="apps" size={24} color="#FF9800" />
              </View>
              <Text style={styles.summaryNumber}>{Object.keys(categoryStats).filter(cat => categoryStats[cat] > 0).length}</Text>
              <Text style={styles.summaryLabel}>참여 카테고리</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Ionicons name="storefront" size={24} color="#6366F1" />
              </View>
              <Text style={styles.summaryNumber}>{participatedBrands.length}</Text>
              <Text style={styles.summaryLabel}>협력 브랜드</Text>
            </View>
          </View>
        </View>

        {/* 카테고리별 완료 현황 */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>📈 카테고리별 완료 현황</Text>
          
          {categories.map((category) => {
            const completed = categoryStats[category.name] || 0;
            const percentage = (completed / category.total) * 100;
            
            return (
              <TouchableOpacity 
                key={category.name}
                style={styles.categoryCard}
                onPress={() => router.push(`/category-mission?category=${category.name}&color=${encodeURIComponent(category.color)}&icon=${category.icon}`)}
              >
                <View style={styles.categoryHeader}>
                  <View style={styles.categoryInfo}>
                    <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                      <Ionicons name={category.icon as any} size={20} color="#FFFFFF" />
                    </View>
                    <View style={styles.categoryText}>
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Text style={styles.categoryProgress}>{completed}/{category.total} 완료</Text>
                    </View>
                  </View>
                  <View style={styles.categoryPercentage}>
                    <Text style={[styles.percentageText, { color: category.color }]}>
                      {Math.round(percentage)}%
                    </Text>
                  </View>
                </View>
                
                <View style={styles.progressBarContainer}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill, 
                        { width: `${percentage}%`, backgroundColor: category.color }
                      ]} 
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 촬영한 브랜드 목록 - 가로 스크롤 칩 스타일 */}
        <View style={styles.eventsSection}>
          <Text style={styles.sectionTitle}>📸 촬영한 브랜드</Text>
          
          {participatedBrands.length > 0 ? (
            <>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.brandChipsContainer}
              >
                {participatedBrands.map((brand, index) => {
                  const brandCount = captures.filter(c => c.brand === brand).length;
                  const firstPhoto = captures.find(c => c.brand === brand);
                  
                  return (
                    <TouchableOpacity 
                      key={brand || `brand-${index}`} 
                      style={styles.brandChip}
                      onPress={() => {
                        if (firstPhoto?.id && brand) {
                          router.push(`/brand-review?id=${firstPhoto.id}&name=${brand}&category=${firstPhoto.category}&photoId=${firstPhoto.id}&from=points-detail&brandName=${encodeURIComponent(brand)}`);
                        }
                      }}
                    >
                      <Text style={styles.brandChipName}>{brand}</Text>
                      <View style={styles.brandChipBadge}>
                        <Text style={styles.brandChipCount}>{brandCount}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              
              <View style={styles.brandSummary}>
                <Ionicons name="images" size={16} color="#666" />
                <Text style={styles.brandSummaryText}>
                  총 {participatedBrands.length}개 브랜드, {captures.length}장 촬영
                </Text>
              </View>
            </>
          ) : (
            <View style={styles.emptyEvent}>
              <Text style={styles.emptyEventText}>아직 촬영한 브랜드가 없습니다</Text>
              <Text style={styles.emptyEventSubtext}>제품을 촬영하고 포인트를 받아보세요!</Text>
            </View>
          )}
        </View>

        {/* 최근 포인트 내역 - 타임라인 + 그룹화 */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>💳 최근 포인트 내역</Text>
          
          {recentActivities.length > 0 ? (
            <>
              {(() => {
                // 날짜별로 그룹화
                const groupedByDate = recentActivities.reduce((groups: any, activity) => {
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
                const groupActivities = (activities: any[]) => {
                  const grouped: any[] = [];
                  const typeGroups: Record<string, any[]> = {};
                  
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

                const displayedDates = Object.keys(groupedByDate).slice(0, showAllHistory ? 10 : 1);

                return displayedDates.map((dateKey) => (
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
                ));
              })()}
              
              {Object.keys(recentActivities.reduce((groups: any, activity) => {
                const date = new Date(activity.timestamp);
                const today = new Date();
                let dateKey = date.toDateString() === today.toDateString() ? '오늘' : '어제';
                if (!groups[dateKey]) groups[dateKey] = [];
                groups[dateKey].push(activity);
                return groups;
              }, {})).length > 1 && (
                <TouchableOpacity 
                  style={styles.viewMoreButton}
                  onPress={() => setShowAllHistory(!showAllHistory)}
                >
                  <Text style={styles.viewMoreText}>
                    {showAllHistory ? '접기' : '더보기'}
                  </Text>
                  <Ionicons 
                    name={showAllHistory ? "chevron-up" : "chevron-down"} 
                    size={16} 
                    color="#4A90E2" 
                  />
                </TouchableOpacity>
              )}
            </>
          ) : (
            <View style={styles.emptyHistory}>
              <Text style={styles.emptyHistoryText}>아직 활동 내역이 없습니다</Text>
              <Text style={styles.emptyHistorySubtext}>미션을 완료하고 포인트를 받아보세요!</Text>
            </View>
          )}
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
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
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  pointsSummary: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  mainPointsCard: {
    backgroundColor: '#6366F1',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 8,
  },
  pointsValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  coinIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  coinText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366F1',
  },
  pointsValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  pointsSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.7,
  },
  summarySection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  summaryCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  summaryIcon: {
    marginBottom: 8,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  categorySection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexShrink: 1,
    marginRight: 12,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  categoryText: {
    flex: 1,
    flexShrink: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  categoryProgress: {
    fontSize: 12,
    color: '#666',
  },
  categoryPercentage: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    flexShrink: 0,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 50,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  eventsSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    alignItems: 'center',
  },
  eventIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventEmoji: {
    fontSize: 24,
  },
  eventInfo: {
    flex: 1,
  },
  eventBrand: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  eventStatus: {
    fontSize: 11,
    color: '#4CAF50',
    fontWeight: '500',
  },
  eventPoints: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventPointsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
  },
  eventNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  eventNoticeText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  historySection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FA',
  },
  historyIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  historyDate: {
    fontSize: 12,
    color: '#666',
  },
  historyAmount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  timelineSection: {
    marginBottom: 20,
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
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginLeft: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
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
  bottomSpacing: {
    height: 20,
  },
  emptyEvent: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyEventText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  emptyEventSubtext: {
    fontSize: 12,
    color: '#CCC',
  },
  emptyHistory: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyHistoryText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  emptyHistorySubtext: {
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
  brandChipsContainer: {
    paddingVertical: 8,
    gap: 8,
  },
  brandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    borderWidth: 1.5,
    borderColor: '#4A90E2',
    gap: 8,
  },
  brandChipName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  brandChipBadge: {
    backgroundColor: '#4A90E2',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandChipCount: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  brandSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  brandSummaryText: {
    fontSize: 12,
    color: '#666',
  },
});
