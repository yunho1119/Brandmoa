import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function RemainingMissionsScreen() {
  const { completedMissions, updatePoints, completeMission } = usePoints();

  const categories = [
    { id: 1, name: '음식', icon: 'restaurant', color: '#FF6B6B' },
    { id: 2, name: '패션', icon: 'shirt', color: '#4ECDC4' },
    { id: 3, name: '뷰티', icon: 'flower', color: '#45B7D1' },
    { id: 4, name: '가전', icon: 'tv', color: '#96CEB4' },
    { id: 5, name: '스포츠', icon: 'basketball', color: '#FECA57' },
    { id: 6, name: '여행', icon: 'airplane', color: '#FF9FF3' },
    { id: 7, name: '자동차', icon: 'car', color: '#54A0FF' },
    { id: 8, name: '도서', icon: 'book', color: '#5F27CD' },
  ];

  // 카테고리별 실제 미션 데이터
  const getCategoryMissions = (categoryName: string) => {
    const missionData: { [key: string]: any[] } = {
      '음식': [
        { id: '음식_1', title: '브랜드 음식 제품 사진', points: 100 },
        { id: '음식_2', title: '음식점 분위기 사진', points: 80 },
        { id: '음식_3', title: '메뉴 추천하기', points: 120 },
        { id: '음식_4', title: '배달 서비스 후기', points: 90 },
        { id: '음식_5', title: '요리 레시피 공유', points: 150 }
      ],
      '패션': [
        { id: '패션_1', title: '브랜드 패션 제품 사진', points: 120 },
        { id: '패션_2', title: '브랜드 착용 후기', points: 100 },
        { id: '패션_3', title: '계절 트렌드 분석', points: 150 },
        { id: '패션_4', title: '쇼핑몰 방문기', points: 90 },
        { id: '패션_5', title: '가성비 아이템 추천', points: 110 }
      ],
      '뷰티': [
        { id: '뷰티_1', title: '브랜드 뷰티 제품 사진', points: 130 },
        { id: '뷰티_2', title: '메이크업 튜토리얼', points: 160 },
        { id: '뷰티_3', title: '스킨케어 루틴', points: 100 },
        { id: '뷰티_4', title: '브랜드 비교 분석', points: 140 },
        { id: '뷰티_5', title: '계절별 관리 팁', points: 120 }
      ],
      '가전': [
        { id: '가전_1', title: '브랜드 가전 제품 사진', points: 110 },
        { id: '가전_2', title: '사용법 가이드', points: 150 },
        { id: '가전_3', title: '에너지 효율 분석', points: 130 },
        { id: '가전_4', title: 'A/S 경험담', points: 120 },
        { id: '가전_5', title: '스마트홈 연동', points: 170 }
      ],
      '스포츠': [
        { id: '스포츠_1', title: '브랜드 스포츠 제품 사진', points: 120 },
        { id: '스포츠_2', title: '운동 루틴 공유', points: 100 },
        { id: '스포츠_3', title: '경기 관람 후기', points: 90 },
        { id: '스포츠_4', title: '헬스장 이용기', points: 110 },
        { id: '스포츠_5', title: '스포츠 영양 정보', points: 140 }
      ],
      '여행': [
        { id: '여행_1', title: '브랜드 여행 제품 사진', points: 150 },
        { id: '여행_2', title: '교통편 꿀팁', points: 120 },
        { id: '여행_3', title: '숙박 시설 후기', points: 110 },
        { id: '여행_4', title: '여행 준비물', points: 90 },
        { id: '여행_5', title: '현지 문화 체험', points: 160 }
      ],
      '자동차': [
        { id: '자동차_1', title: '브랜드 자동차 제품 사진', points: 180 },
        { id: '자동차_2', title: '연비 측정기', points: 140 },
        { id: '자동차_3', title: '정비소 추천', points: 120 },
        { id: '자동차_4', title: '드라이브 코스', points: 100 },
        { id: '자동차_5', title: '자동차 용품 리뷰', points: 110 }
      ],
      '도서': [
        { id: '도서_1', title: '브랜드 도서 제품 사진', points: 130 },
        { id: '도서_2', title: '독서 모임 후기', points: 150 },
        { id: '도서_3', title: '작가와의 만남', points: 160 },
        { id: '도서_4', title: '서점 탐방기', points: 100 },
        { id: '도서_5', title: '장르별 추천도서', points: 120 }
      ]
    };
    return missionData[categoryName] || [];
  };

  // 남은 미션들 계산
  const getRemainingMissions = () => {
    const allMissions: any[] = [];
    categories.forEach(category => {
      const categoryMissions = getCategoryMissions(category.name);
      categoryMissions.forEach(mission => {
        if (!completedMissions.includes(mission.id)) {
          allMissions.push({
            ...mission,
            category: category.name,
            icon: category.icon,
            color: category.color
          });
        }
      });
    });
    return allMissions.sort((a: any, b: any) => a.category.localeCompare(b.category));
  };

  const remainingMissions = getRemainingMissions();

  const handleMissionPress = (mission: any) => {
    Alert.alert(
      '미션 시작',
      `${mission.category} 카테고리의 미션을 시작하시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '시작하기',
          onPress: () => {
            // 카테고리 미션 페이지로 이동
            router.push({
              pathname: '/category-mission',
              params: {
                category: mission.category,
                color: mission.color,
                icon: mission.icon
              }
            });
          }
        }
      ]
    );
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
        <Text style={styles.headerTitle}>남은 미션</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 요약 정보 */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Ionicons name="list-outline" size={24} color="#4A90E2" />
              <Text style={styles.summaryTitle}>남은 미션 현황</Text>
            </View>
            <View style={styles.summaryStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{remainingMissions.length}</Text>
                <Text style={styles.statLabel}>남은 미션</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {remainingMissions.reduce((sum, mission) => sum + mission.points, 0)}
                </Text>
                <Text style={styles.statLabel}>획득 가능 포인트</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 미션 리스트 */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>미션 목록</Text>
          <Text style={styles.sectionSubtitle}>카테고리별로 정렬된 남은 미션들입니다</Text>
          
          {remainingMissions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="checkmark-circle" size={64} color="#34C759" />
              <Text style={styles.emptyTitle}>🎉 모든 미션 완료!</Text>
              <Text style={styles.emptySubtitle}>이번 주 모든 미션을 완료했습니다!</Text>
            </View>
          ) : (
            <View style={styles.missionList}>
              {remainingMissions.map((mission, index) => (
                <TouchableOpacity
                  key={mission.id}
                  style={styles.missionCard}
                  onPress={() => handleMissionPress(mission)}
                >
                  <View style={styles.missionHeader}>
                    <View style={[styles.missionIcon, { backgroundColor: mission.color }]}>
                      <Ionicons name={mission.icon as any} size={20} color="#FFFFFF" />
                    </View>
                    <View style={styles.missionInfo}>
                      <Text style={styles.missionTitle}>{mission.title}</Text>
                      <Text style={styles.missionCategory}>{mission.category} 카테고리</Text>
                    </View>
                    <View style={styles.missionPoints}>
                      <Text style={styles.pointsText}>{mission.points}P</Text>
                    </View>
                  </View>
                  
                  <View style={styles.missionFooter}>
                    <View style={styles.difficultyBadge}>
                      <Text style={styles.difficultyText}>
                        {mission.points >= 150 ? '어려움' : mission.points >= 100 ? '보통' : '쉬움'}
                      </Text>
                    </View>
                    <View style={styles.startButton}>
                      <Ionicons name="play" size={16} color="#4A90E2" />
                      <Text style={styles.startButtonText}>미션 시작</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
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
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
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
  scrollView: {
    flex: 1,
  },
  summarySection: {
    padding: 20,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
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
    textAlign: 'center',
  },
  missionSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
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
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#34C759',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  missionList: {
    gap: 12,
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  missionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  missionInfo: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  missionCategory: {
    fontSize: 12,
    color: '#666',
  },
  missionPoints: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A90E2',
  },
  missionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  startButtonText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  difficultyBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 20,
  },
});
