import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function CategoryMissionScreen() {
  const { category, color, icon } = useLocalSearchParams();
  const { updatePoints, currentPoints, completedMissions, completeMission } = usePoints();

  // 카테고리별 5개 미션 데이터
  const getMissionsForCategory = (categoryName: string) => {
    const missionData: { [key: string]: any[] } = {
             '음식': [
         { id: '음식_1', title: '브랜드 음식 제품 사진', description: '브랜드의 대표 음식이나 신메뉴를 사진으로 찍어 공유', points: 100, icon: 'camera', difficulty: '쉬움' },
        { id: '음식_2', title: '음식점 분위기 사진', description: '식당의 인테리어와 분위기를 담은 사진 업로드', points: 80, icon: 'camera', difficulty: '쉬움' },
        { id: '음식_3', title: '메뉴 추천하기', description: '친구들에게 추천하고 싶은 메뉴와 이유 공유', points: 120, icon: 'heart', difficulty: '보통' },
        { id: '음식_4', title: '배달 서비스 후기', description: '배달음식 주문 경험과 만족도 평가', points: 90, icon: 'bicycle', difficulty: '쉬움' },
        { id: '음식_5', title: '요리 레시피 공유', description: '집에서 만든 요리 레시피와 완성 사진 업로드', points: 150, icon: 'book', difficulty: '어려움' }
      ],
             '패션': [
         { id: '패션_1', title: '브랜드 패션 제품 사진', description: '착용하고 있는 패션 브랜드 제품을 사진으로 찍어 공유', points: 120, icon: 'camera', difficulty: '쉬움' },
        { id: '패션_2', title: '브랜드 착용 후기', description: '최근 구매한 의류 브랜드의 착용감과 품질 리뷰', points: 100, icon: 'star', difficulty: '쉬움' },
        { id: '패션_3', title: '계절 트렌드 분석', description: '이번 시즌 유행하는 패션 아이템과 스타일 분석', points: 150, icon: 'trending-up', difficulty: '어려움' },
        { id: '패션_4', title: '쇼핑몰 방문기', description: '패션 매장 방문 후 신상품 정보와 매장 분위기 공유', points: 90, icon: 'storefront', difficulty: '쉬움' },
        { id: '패션_5', title: '가성비 아이템 추천', description: '합리적인 가격의 패션 아이템 발굴과 추천', points: 110, icon: 'pricetag', difficulty: '보통' }
      ],
             '뷰티': [
         { id: '뷰티_1', title: '브랜드 뷰티 제품 사진', description: '사용 중인 뷰티 브랜드 제품을 사진으로 찍어 공유', points: 130, icon: 'camera', difficulty: '쉬움' },
        { id: '뷰티_2', title: '메이크업 튜토리얼', description: '나만의 메이크업 방법을 단계별로 공유', points: 160, icon: 'brush', difficulty: '어려움' },
        { id: '뷰티_3', title: '스킨케어 루틴', description: '아침/저녁 스킨케어 루틴과 사용 제품 소개', points: 100, icon: 'water', difficulty: '쉬움' },
        { id: '뷰티_4', title: '브랜드 비교 분석', description: '유사한 제품군의 브랜드별 차이점과 특징 분석', points: 140, icon: 'analytics', difficulty: '어려움' },
        { id: '뷰티_5', title: '계절별 관리 팁', description: '계절에 맞는 피부/헤어 관리 노하우 공유', points: 120, icon: 'leaf', difficulty: '보통' }
      ],
             '가전': [
         { id: '가전_1', title: '브랜드 가전 제품 사진', description: '집에 있는 가전 브랜드 제품을 사진으로 찍어 공유', points: 110, icon: 'camera', difficulty: '쉬움' },
        { id: '가전_2', title: '사용법 가이드', description: '복잡한 가전제품의 쉬운 사용법과 팁 설명', points: 150, icon: 'help-circle', difficulty: '어려움' },
        { id: '가전_3', title: '에너지 효율 분석', description: '가전제품의 전력소비와 효율성 측정 후기', points: 130, icon: 'flash', difficulty: '보통' },
        { id: '가전_4', title: 'A/S 경험담', description: '제품 수리나 A/S 서비스 이용 경험 공유', points: 120, icon: 'construct', difficulty: '보통' },
        { id: '가전_5', title: '스마트홈 연동', description: 'IoT 기능이나 스마트홈 연동 설정 과정 공유', points: 170, icon: 'home', difficulty: '어려움' }
      ],
             '스포츠': [
         { id: '스포츠_1', title: '브랜드 스포츠 제품 사진', description: '사용 중인 스포츠 브랜드 용품이나 장비를 사진으로 찍어 공유', points: 120, icon: 'camera', difficulty: '쉬움' },
        { id: '스포츠_2', title: '운동 루틴 공유', description: '나만의 운동 계획과 실천 방법 소개', points: 100, icon: 'timer', difficulty: '쉬움' },
        { id: '스포츠_3', title: '경기 관람 후기', description: '스포츠 경기 직관이나 관람 경험담 작성', points: 90, icon: 'trophy', difficulty: '쉬움' },
        { id: '스포츠_4', title: '헬스장 이용기', description: '헬스장이나 스포츠센터 시설과 서비스 평가', points: 110, icon: 'barbell', difficulty: '보통' },
        { id: '스포츠_5', title: '스포츠 영양 정보', description: '운동과 관련된 영양제나 보충제 정보 공유', points: 140, icon: 'nutrition', difficulty: '어려움' }
      ],
             '여행': [
         { id: '여행_1', title: '브랜드 여행 제품 사진', description: '여행에서 사용하는 브랜드 제품(가방, 의류 등)을 사진으로 찍어 공유', points: 150, icon: 'camera', difficulty: '쉬움' },
        { id: '여행_2', title: '교통편 꿀팁', description: '효율적인 교통수단 이용법과 비용 절약 방법', points: 120, icon: 'car', difficulty: '보통' },
        { id: '여행_3', title: '숙박 시설 후기', description: '호텔, 펜션, 게스트하우스 등 숙박 경험담', points: 110, icon: 'bed', difficulty: '보통' },
        { id: '여행_4', title: '여행 준비물', description: '목적지별 필수 준비물과 패킹 리스트 공유', points: 90, icon: 'bag', difficulty: '쉬움' },
        { id: '여행_5', title: '현지 문화 체험', description: '여행지의 독특한 문화나 체험 활동 소개', points: 160, icon: 'people', difficulty: '어려움' }
      ],
             '자동차': [
         { id: '자동차_1', title: '브랜드 자동차 제품 사진', description: '내 차량이나 자동차 브랜드 제품을 사진으로 찍어 공유', points: 180, icon: 'camera', difficulty: '쉬움' },
        { id: '자동차_2', title: '연비 측정기', description: '실제 주행을 통한 연비 측정과 절약 팁', points: 140, icon: 'leaf', difficulty: '보통' },
        { id: '자동차_3', title: '정비소 추천', description: '믿을 만한 정비소나 카센터 이용 후기', points: 120, icon: 'build', difficulty: '보통' },
        { id: '자동차_4', title: '드라이브 코스', description: '추천할 만한 드라이브 코스와 경치 소개', points: 100, icon: 'road', difficulty: '쉬움' },
        { id: '자동차_5', title: '자동차 용품 리뷰', description: '유용한 차량 용품이나 액세서리 사용 후기', points: 110, icon: 'settings', difficulty: '보통' }
      ],
             '도서': [
         { id: '도서_1', title: '브랜드 도서 제품 사진', description: '읽고 있는 책이나 출판사 브랜드 제품을 사진으로 찍어 공유', points: 130, icon: 'camera', difficulty: '쉬움' },
        { id: '도서_2', title: '독서 모임 후기', description: '북클럽이나 독서모임 참여 경험과 토론 내용 공유', points: 150, icon: 'people-circle', difficulty: '어려움' },
        { id: '도서_3', title: '작가와의 만남', description: '저자 강연회나 사인회 참석 후기와 인사이트', points: 160, icon: 'person', difficulty: '어려움' },
        { id: '도서_4', title: '서점 탐방기', description: '독특한 서점이나 도서관 방문 경험 공유', points: 100, icon: 'storefront', difficulty: '쉬움' },
        { id: '도서_5', title: '장르별 추천도서', description: '특정 장르의 추천 도서와 선정 이유 설명', points: 120, icon: 'star', difficulty: '보통' }
      ]
    };
    
    return missionData[categoryName] || [];
  };

  const missions = getMissionsForCategory(category as string);

  const handleMissionComplete = (missionId: string, points: number, missionTitle?: string) => {
    if (completedMissions.includes(missionId)) {
      Alert.alert('알림', '이미 완료한 미션입니다.');
      return;
    }

    // Context를 통해 미션 완료 처리
    completeMission(missionId);
    updatePoints(points, missionTitle || `${category} 카테고리 미션 완료`, 'mission');
    
    Alert.alert(
      '미션 완료! 🎉',
      `${points}P가 적립되었습니다!\n주간 진행률이 업데이트되었습니다! 🏃‍♂️`,
      [{ text: '확인' }]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '쉬움': return '#4CAF50';
      case '보통': return '#FF9800';
      case '어려움': return '#F44336';
      default: return '#999';
    }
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
        <Text style={styles.headerTitle}>{category} 미션</Text>
        <View style={styles.placeholder} />
      </View>

      {/* 카테고리 정보 */}
      <View style={styles.categoryInfo}>
        <View style={[styles.categoryIconLarge, { backgroundColor: color as string }]}>
          <Ionicons name={icon as any} size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.categoryTitle}>{category} 카테고리</Text>
        <Text style={styles.categoryDescription}>
          {category} 관련 미션을 완료하고 포인트를 획득하세요!
        </Text>
        <View style={styles.statsRow}>
          <Text style={styles.statText}>전체 미션: {missions.length}개</Text>
          <Text style={styles.statText}>완료: {completedMissions.length}개</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 미션 리스트 */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>미션 목록</Text>
          
          {missions.map((mission) => {
            const isCompleted = completedMissions.includes(mission.id);
            
            return (
              <View key={mission.id} style={[styles.missionCard, isCompleted && styles.completedCard]}>
                <View style={styles.missionHeader}>
                  <View style={styles.missionIconContainer}>
                    <Ionicons name={mission.icon} size={20} color={color as string} />
                  </View>
                  <View style={styles.missionInfo}>
                    <Text style={[styles.missionTitle, isCompleted && styles.completedText]}>
                      {mission.title}
                    </Text>
                    <View style={styles.missionMeta}>
                      <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(mission.difficulty) }]}>
                        <Text style={styles.difficultyText}>{mission.difficulty}</Text>
                      </View>
                      <View style={styles.pointsBadge}>
                        <Ionicons name="diamond" size={12} color="#FFD700" />
                        <Text style={styles.pointsText}>{mission.points}P</Text>
                      </View>
                    </View>
                  </View>
                  {isCompleted && (
                    <View style={styles.completedIcon}>
                      <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                    </View>
                  )}
                </View>
                
                <Text style={[styles.missionDescription, isCompleted && styles.completedText]}>
                  {mission.description}
                </Text>
                
                <TouchableOpacity 
                  style={[
                    styles.missionButton, 
                    isCompleted ? styles.completedButton : { backgroundColor: color as string }
                  ]}
                  onPress={() => handleMissionComplete(mission.id, mission.points, mission.title)}
                  disabled={isCompleted}
                >
                  <Text style={styles.buttonText}>
                    {isCompleted ? '완료됨' : '미션 시작'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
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
  categoryInfo: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#F8F9FA',
  },
  categoryIconLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
  },
  statText: {
    fontSize: 12,
    color: '#999',
  },
  scrollView: {
    flex: 1,
  },
  missionSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  completedCard: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E8E8E8',
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  missionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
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
    marginBottom: 8,
  },
  completedText: {
    color: '#999',
  },
  missionMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 18,
  },
  difficultyText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 12,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#6366F1',
    borderRadius: 12,
    gap: 3,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  pointsText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  completedIcon: {
    marginLeft: 8,
  },
  missionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  missionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomSpacing: {
    height: 20,
  },
});
