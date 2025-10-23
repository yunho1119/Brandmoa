import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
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
import BottomNavigation from './components/BottomNavigation';

export default function WeeklyMissionScreen() {
  const { currentPoints, completedMissions } = usePoints();
  const [animatedProgress, setAnimatedProgress] = useState(0);
  
  const categories = [
    { id: 1, name: '음식', icon: 'restaurant', color: '#FF6B6B', missions: 5 },
    { id: 2, name: '패션', icon: 'shirt', color: '#4ECDC4', missions: 5 },
    { id: 3, name: '뷰티', icon: 'flower', color: '#45B7D1', missions: 5 },
    { id: 4, name: '가전', icon: 'tv', color: '#96CEB4', missions: 5 },
    { id: 5, name: '스포츠', icon: 'basketball', color: '#FECA57', missions: 5 },
    { id: 6, name: '여행', icon: 'airplane', color: '#FF9FF3', missions: 5 },
    { id: 7, name: '자동차', icon: 'car', color: '#54A0FF', missions: 5 },
    { id: 8, name: '도서', icon: 'book', color: '#5F27CD', missions: 5 },
  ];

  const totalMissions = categories.reduce((sum, cat) => sum + cat.missions, 0);
  const weeklyEarnedPoints = Math.floor(currentPoints * 0.3);
  const progressPercentage = (completedMissions.length / totalMissions) * 100;
  
  // 남은 미션들 계산
  const getRemainingMissions = () => {
    const allMissions: any[] = [];
    categories.forEach(category => {
      for (let i = 1; i <= category.missions; i++) {
        const missionId = `${category.name}_${i}`;
        if (!completedMissions.includes(missionId)) {
          allMissions.push({
            id: missionId,
            category: category.name,
            title: `${category.name} 미션 ${i}`,
            points: Math.floor(Math.random() * 100) + 50, // 50-150 포인트
            icon: category.icon,
            color: category.color
          });
        }
      }
    });
    return allMissions.sort((a: any, b: any) => b.points - a.points); // 포인트 높은 순으로 정렬
  };

  // 진행률 애니메이션
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progressPercentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [progressPercentage]);

  const weeklyProgress = {
    completed: completedMissions.length,
    total: totalMissions,
    points: weeklyEarnedPoints,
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
        <Text style={styles.headerTitle}>주간미션</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle-outline" size={24} color="#999" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 주간 진행률 */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>이번 주 진행률</Text>
            <Text style={styles.progressPoints}>+{weeklyProgress.points}P</Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${animatedProgress}%` }
                ]} 
              />
              {completedMissions.length > 0 && (
                <View style={[styles.runnerIcon, { left: `${Math.max(animatedProgress - 2, 0)}%` }]}>
                  <Text style={styles.runnerEmoji}>🚀</Text>
                </View>
              )}
            </View>
            <Text style={styles.progressText}>
              {weeklyProgress.completed}/{weeklyProgress.total} 완료 ({Math.round(animatedProgress)}%)
            </Text>
          </View>

          <View style={styles.progressStats}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{weeklyProgress.completed}</Text>
              <Text style={styles.statLabel}>완료한 미션</Text>
            </View>
            <View style={styles.statBox}>
              <TouchableOpacity 
                style={styles.remainingCountContainer}
                onPress={() => {
                  const remainingMissions = getRemainingMissions();
                  if (remainingMissions.length === 0) {
                    Alert.alert('🎉 축하합니다!', '모든 미션을 완료했습니다!');
                    return;
                  }
                  router.push('/remaining-missions');
                }}
              >
                <Text style={styles.remainingCountText}>
                  {weeklyProgress.total - weeklyProgress.completed}
                </Text>
              </TouchableOpacity>
              <Text style={styles.statLabel}>남은 미션</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{weeklyProgress.points}</Text>
              <Text style={styles.statLabel}>획득 포인트</Text>
            </View>
          </View>
        
        </View>

        {/* 카테고리 섹션 */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>카테고리별 미션</Text>
          <Text style={styles.sectionSubtitle}>관심있는 카테고리를 선택하여 미션을 확인하세요</Text>
          
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id} 
                style={styles.categoryCard}
                onPress={() => {
                  router.push(`/category-mission?category=${category.name}&color=${encodeURIComponent(category.color)}&icon=${category.icon}`);
                }}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Ionicons name={category.icon as any} size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
                <View style={styles.missionBadge}>
                  <Text style={styles.missionCount}>{category.missions}</Text>
                  <Text style={styles.missionLabel}>미션</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 브랜드 요청 미션 */}
        <View style={styles.recommendedSection}>
          <View style={styles.brandMissionHeader}>
            <Text style={styles.sectionTitle}>Brand가 요청하는 미션</Text>
            <View style={styles.eventBadge}>
              <Text style={styles.eventText}>🎁 이벤트 진행중</Text>
            </View>
          </View>
          <Text style={styles.eventDescription}>
            미션 완료 시 추첨을 통해 브랜드 상품을 증정합니다! (기간: 2025.01.15 - 2025.02.15)
          </Text>
          
          <View style={styles.recommendedList}>
            <TouchableOpacity 
              style={styles.missionCard}
              onPress={() => router.push('/daily-recommended?brand=starbucks')}
            >
              <View style={styles.missionIcon}>
                <Ionicons name="camera" size={20} color="#4A90E2" />
              </View>
              <View style={styles.missionContent}>
                <Text style={styles.missionTitle}>스타벅스 신메뉴 사진 업로드</Text>
                <Text style={styles.missionDescription}>새로 출시된 메뉴의 사진을 찍어 공유해주세요</Text>
                <View style={styles.rewardContainer}>
                  <View style={styles.missionReward}>
                    <Ionicons name="diamond" size={12} color="#FFD700" />
                    <Text style={styles.rewardText}>150P</Text>
                  </View>
                  <View style={styles.prizeInfo}>
                    <Text style={styles.prizeText}>🎁 텀블러 5개 추첨</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.missionStatus}
                onPress={() => router.push('/daily-recommended?brand=starbucks')}
              >
                <Text style={styles.statusText}>시작하기</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.missionCard}
              onPress={() => router.push('/daily-recommended?brand=nike')}
            >
              <View style={styles.missionIcon}>
                <Ionicons name="star" size={20} color="#FF6B6B" />
              </View>
              <View style={styles.missionContent}>
                <Text style={styles.missionTitle}>나이키 신발 리뷰 작성</Text>
                <Text style={styles.missionDescription}>최근 구매한 나이키 제품에 대한 솔직한 후기</Text>
                <View style={styles.rewardContainer}>
                  <View style={styles.missionReward}>
                    <Ionicons name="diamond" size={12} color="#FFD700" />
                    <Text style={styles.rewardText}>180P</Text>
                  </View>
                  <View style={styles.prizeInfo}>
                    <Text style={styles.prizeText}>🎁 에어맥스 3짝 추첨</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.missionStatus}
                onPress={() => router.push('/daily-recommended?brand=nike')}
              >
                <Text style={styles.statusText}>시작하기</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.missionCard}
              onPress={() => router.push('/daily-recommended?brand=chanel')}
            >
              <View style={styles.missionIcon}>
                <Ionicons name="heart" size={20} color="#FF9FF3" />
              </View>
              <View style={styles.missionContent}>
                <Text style={styles.missionTitle}>샤넬 향수 체험기</Text>
                <Text style={styles.missionDescription}>매장에서 향수를 체험하고 느낀점을 작성해주세요</Text>
                <View style={styles.rewardContainer}>
                  <View style={styles.missionReward}>
                    <Ionicons name="diamond" size={12} color="#FFD700" />
                    <Text style={styles.rewardText}>250P</Text>
                  </View>
                  <View style={styles.prizeInfo}>
                    <Text style={styles.prizeText}>🎁 미니 향수 2개 추첨</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.missionStatus}
                onPress={() => router.push('/daily-recommended?brand=chanel')}
              >
                <Text style={styles.statusText}>시작하기</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.missionCard}
              onPress={() => router.push('/snail-racing-game')}
            >
              <View style={styles.missionIcon}>
                <Ionicons name="game-controller" size={20} color="#FFD700" />
              </View>
              <View style={styles.missionContent}>
                <Text style={styles.missionTitle}>카카오게임 체험하기</Text>
                <Text style={styles.missionDescription}>달팽이 레이싱 게임을 체험하고 재미를 느껴보세요!</Text>
                <View style={styles.rewardContainer}>
                  <View style={styles.missionReward}>
                    <Ionicons name="diamond" size={12} color="#FFD700" />
                    <Text style={styles.rewardText}>100P</Text>
                  </View>
                  <View style={styles.prizeInfo}>
                    <Text style={styles.prizeText}>🎮 게임 승리시 포인트 지급</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.missionStatus}
                onPress={() => router.push('/snail-racing-game')}
              >
                <Text style={styles.statusText}>시작하기</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 하단 네비게이션 */}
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
  helpButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  progressSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#F8F9FA',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  progressPoints: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  progressBarContainer: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 8,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  runnerIcon: {
    position: 'absolute',
    top: -12,
    transform: [{ translateX: -8 }],
    zIndex: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 2,
    paddingVertical: 1,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  runnerEmoji: {
    fontSize: 16,
    textAlign: 'center',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  categorySection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  missionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  missionCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginRight: 4,
  },
  missionLabel: {
    fontSize: 12,
    color: '#666',
  },
  recommendedSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  recommendedList: {
    marginTop: 16,
  },
  missionCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  missionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  missionContent: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  missionDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  brandMissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventBadge: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  eventText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  eventDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 16,
    lineHeight: 16,
  },
  rewardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  missionReward: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFD700',
    marginLeft: 4,
  },
  prizeInfo: {
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  prizeText: {
    fontSize: 10,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  missionStatus: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#4A90E2',
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  bottomSpacing: {
    height: 20,
  },
  remainingCountContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  remainingCountText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});
