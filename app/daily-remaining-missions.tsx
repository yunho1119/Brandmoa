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
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function DailyRemainingMissionsScreen() {
  const { missions } = useLocalSearchParams();
  const { updatePoints, completeMission } = usePoints();

  // 파라미터에서 미션 데이터 파싱
  const remainingMissions = missions ? JSON.parse(missions as string) : [];

  const handleMissionPress = (mission: any) => {
    Alert.alert(
      '미션 완료',
      `${mission.title}\n\n${mission.points}P를 획득하시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '완료하기',
          onPress: () => {
            // 미션 완료 처리
            completeMission(`daily_${mission.id}`);
            updatePoints(mission.points, mission.title, 'mission');
            
            Alert.alert(
              '미션 완료! 🎉',
              `${mission.points}P가 적립되었습니다!`,
              [{ text: '확인' }]
            );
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
        <Text style={styles.headerTitle}>남은 일일미션</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 요약 정보 */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Ionicons name="calendar-outline" size={24} color="#4A90E2" />
              <Text style={styles.summaryTitle}>오늘의 남은 미션</Text>
            </View>
            <View style={styles.summaryStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{remainingMissions.length}</Text>
                <Text style={styles.statLabel}>남은 미션</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {remainingMissions.reduce((sum: number, mission: any) => sum + mission.points, 0)}
                </Text>
                <Text style={styles.statLabel}>획득 가능 포인트</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 미션 리스트 */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>미션 목록</Text>
          <Text style={styles.sectionSubtitle}>아직 완료하지 않은 일일미션들입니다</Text>
          
          {remainingMissions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="checkmark-circle" size={64} color="#34C759" />
              <Text style={styles.emptyTitle}>🎉 모든 미션 완료!</Text>
              <Text style={styles.emptySubtitle}>오늘의 모든 일일미션을 완료했습니다!</Text>
            </View>
          ) : (
            <View style={styles.missionList}>
              {remainingMissions.map((mission: any, index: number) => (
                <TouchableOpacity
                  key={mission.id}
                  style={styles.missionCard}
                  onPress={() => handleMissionPress(mission)}
                >
                  <View style={styles.missionHeader}>
                    <View style={styles.missionIcon}>
                      <Ionicons name="star" size={20} color="#FFD700" />
                    </View>
                    <View style={styles.missionInfo}>
                      <Text style={styles.missionTitle}>{mission.title}</Text>
                      <Text style={styles.missionType}>일일미션</Text>
                    </View>
                    <View style={styles.missionPoints}>
                      <Text style={styles.pointsText}>{mission.points}P</Text>
                    </View>
                  </View>
                  
                  <View style={styles.missionFooter}>
                    <View style={styles.completeButton}>
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      <Text style={styles.completeButtonText}>완료하기</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#999" />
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
    backgroundColor: '#FFF3CD',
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
  missionType: {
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
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#34C759',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  completeButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 20,
  },
});
