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

export default function DailyMissionScreen() {
  const [selectedMissions, setSelectedMissions] = useState<number[]>([]);
  const { updatePoints, completeMission, completedMissions, currentPoints } = usePoints();

  const dailyMissions = [
    {
      id: 1,
      title: '아침에 자주먹는 커피브랜드와 메뉴찍기!',
      points: 50,
    },
    {
      id: 2,
      title: '오늘 편의점에 갔었나요? 편의점 메뉴찍고 인증샷',
      points: 100,
    },
    {
      id: 3,
      title: 'CU 에 있는 연세우유빵 사서 사진찍으면',
      points: 300,
    },
    {
      id: 4,
      title: '오늘은 소주가 생각나는 날~ 자주 먹는 소주 브랜드와 굿! 인증샷',
      points: 1000,
    },
  ].map(mission => ({
    ...mission,
    completed: completedMissions.includes(`daily_${mission.id}`)
  }));

  // 실제 완료된 일일미션 계산
  const completedDailyMissions = completedMissions.filter(id => id.startsWith('daily_'));
  
  // 실제 완료된 미션의 포인트 합계 계산
  const actualCompletedPoints = completedDailyMissions.reduce((total, missionId) => {
    const missionNumber = parseInt(missionId.replace('daily_', ''));
    const mission = dailyMissions.find(m => m.id === missionNumber);
    return total + (mission?.points || 0);
  }, 0);
  
  const dailyProgress = {
    completed: completedDailyMissions.length,
    total: 4,
    points: actualCompletedPoints, // 실제 완료된 미션의 포인트 합계
  };

  const toggleMission = (missionId: number) => {
    if (selectedMissions.includes(missionId)) {
      setSelectedMissions(selectedMissions.filter(id => id !== missionId));
    } else {
      setSelectedMissions([...selectedMissions, missionId]);
    }
  };

  const handleMissionComplete = () => {
    if (selectedMissions.length === 0) {
      Alert.alert('알림', '완료할 미션을 선택해주세요.');
      return;
    }

    const totalPoints = selectedMissions.reduce((sum, id) => {
      const mission = dailyMissions.find(m => m.id === id);
      return sum + (mission?.points || 0);
    }, 0);

    // 포인트 업데이트 및 미션 완료 처리
    const missionTitles = selectedMissions.map(id => {
      const mission = dailyMissions.find(m => m.id === id);
      return mission?.title || '일일 미션';
    }).join(', ');
    
    updatePoints(totalPoints, `일일 미션 완료 (${missionTitles})`, 'mission');
    selectedMissions.forEach(missionId => {
      completeMission(`daily_${missionId}`);
    });

    Alert.alert(
      '미션 완료!', 
      `${totalPoints}P를 획득했습니다! 🎉\n\nAI가 당신의 브랜드 성향을 분석 중입니다...`,
      [
        {
          text: 'AI 분석 보기',
          onPress: () => {
            setSelectedMissions([]);
            setTimeout(() => {
              router.push('/ai-analysis-result');
            }, 500);
          }
        },
        {
          text: '나중에 보기',
          onPress: () => setSelectedMissions([])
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
        <Text style={styles.headerTitle}>일일미션</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle-outline" size={24} color="#999" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 오늘의 Brand 진행률 */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>오늘의 Brand 진행률</Text>
            <Text style={styles.progressPoints}>+{dailyProgress.points}P</Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${(dailyProgress.completed / dailyProgress.total) * 100}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {dailyProgress.completed}/{dailyProgress.total} 완료
            </Text>
          </View>

          <View style={styles.progressStats}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{dailyProgress.completed}</Text>
              <Text style={styles.statLabel}>완료한 미션</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{dailyProgress.total - dailyProgress.completed}</Text>
              <Text style={styles.statLabel}>남은 미션</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{dailyProgress.points}</Text>
              <Text style={styles.statLabel}>획득 포인트</Text>
            </View>
          </View>
          
        </View>

        {/* 일일 미션 리스트 */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>오늘의 미션</Text>
          <Text style={styles.sectionSubtitle}>원하는 미션을 선택하고 완료해보세요!</Text>
          
          <View style={styles.missionList}>
            {dailyMissions.map((mission) => (
              <TouchableOpacity 
                key={mission.id} 
                style={[
                  styles.missionCard,
                  selectedMissions.includes(mission.id) && styles.missionCardSelected,
                  mission.completed && styles.missionCardCompleted
                ]}
                onPress={() => !mission.completed && toggleMission(mission.id)}
                disabled={mission.completed}
              >
                <View style={styles.radioButton}>
                  <View style={[
                    styles.radioOuter,
                    selectedMissions.includes(mission.id) && styles.radioSelected,
                    mission.completed && styles.radioCompleted
                  ]}>
                    {selectedMissions.includes(mission.id) && !mission.completed && (
                      <View style={styles.radioInner} />
                    )}
                    {mission.completed && (
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    )}
                  </View>
                </View>
                
                <View style={styles.missionContent}>
                  <Text style={[
                    styles.missionTitle,
                    mission.completed && styles.missionTitleCompleted
                  ]}>{mission.title}</Text>
                  <View style={styles.missionReward}>
                    <Ionicons name="diamond" size={12} color="#FFD700" />
                    <Text style={styles.rewardText}>{mission.points}P</Text>
                  </View>
                </View>

                <View style={styles.missionStatus}>
                  <Ionicons 
                    name={mission.completed ? "checkmark-circle" : (selectedMissions.includes(mission.id) ? "checkmark-circle" : "radio-button-off")} 
                    size={24} 
                    color={mission.completed ? "#34C759" : (selectedMissions.includes(mission.id) ? "#4A90E2" : "#DDD")} 
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 지난 브아 보기 */}
        <View style={styles.historySection}>
          <TouchableOpacity style={styles.historyButton}>
            <Text style={styles.historyText}>지난 브아(브랜드모아) 보기</Text>
            <Ionicons name="chevron-forward" size={20} color="#4A90E2" />
          </TouchableOpacity>
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 완료하기 버튼 */}
      {selectedMissions.length > 0 && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.completeButton}
            onPress={handleMissionComplete}
          >
            <Text style={styles.completeButtonText}>
              선택한 미션 완료하기 ({selectedMissions.length}개)
            </Text>
          </TouchableOpacity>
        </View>
      )}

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
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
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
  missionSection: {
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
  missionList: {
    marginTop: 8,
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
    alignItems: 'center',
  },
  missionCardSelected: {
    borderColor: '#4A90E2',
    backgroundColor: '#F8FBFF',
  },
  radioButton: {
    marginRight: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#DDD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#4A90E2',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4A90E2',
  },
  missionContent: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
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
  missionStatus: {
    marginLeft: 12,
  },
  missionCardCompleted: {
    backgroundColor: '#F0F8F0',
    borderColor: '#34C759',
    borderWidth: 1,
  },
  missionTitleCompleted: {
    color: '#666',
    textDecorationLine: 'line-through',
  },
  radioCompleted: {
    backgroundColor: '#34C759',
  },
  remainingMissionsButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    marginTop: 16,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  remainingMissionsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  remainingMissionsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  remainingMissionsText: {
    flex: 1,
  },
  remainingMissionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  remainingMissionsSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  historySection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  historyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4A90E2',
    marginRight: 8,
  },
  bottomSpacing: {
    height: 100,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  completeButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
