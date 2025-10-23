import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface TimeSlotMission {
  id: string;
  timeSlot: '아침' | '점심' | '저녁' | '밤';
  timeRange: string;
  title: string;
  description: string;
  missions: string[];
  emoji: string;
  color: string;
  points: number;
  completed: boolean;
  progress: number;
  maxProgress: number;
}

export default function TwentyFourHourBrandsScreen() {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeSlotMissions, setTimeSlotMissions] = useState<TimeSlotMission[]>([
    {
      id: 'morning',
      timeSlot: '아침',
      timeRange: '6:00 - 12:00',
      title: '모닝 브랜드 컬렉션',
      description: '하루를 시작하는 브랜드들을 수집하세요',
      missions: [
        '아침 식료품/음료 촬영',
        '출근길 교통수단 브랜드 촬영', 
        '사무용품 브랜드 촬영'
      ],
      emoji: '🌅',
      color: '#FF9500',
      points: 300,
      completed: false,
      progress: 0,
      maxProgress: 3
    },
    {
      id: 'lunch',
      timeSlot: '점심',
      timeRange: '12:00 - 18:00',
      title: '런치타임 브랜드 헌트',
      description: '활동적인 오후의 브랜드들을 찾아보세요',
      missions: [
        '점심 음식점/배달앱 브랜드 촬영',
        '간식/음료 브랜드 촬영',
        '쇼핑/구매 브랜드 촬영'
      ],
      emoji: '🍽️',
      color: '#34C759',
      points: 350,
      completed: false,
      progress: 0,
      maxProgress: 3
    },
    {
      id: 'evening',
      timeSlot: '저녁',
      timeRange: '18:00 - 24:00',
      title: '이브닝 라이프스타일',
      description: '하루를 마무리하는 브랜드들을 수집하세요',
      missions: [
        '저녁 식사 관련 브랜드 촬영',
        '여가활동 브랜드 촬영',
        '집 안의 생활용품 브랜드 촬영'
      ],
      emoji: '🌆',
      color: '#007AFF',
      points: 400,
      completed: false,
      progress: 0,
      maxProgress: 3
    },
    {
      id: 'night',
      timeSlot: '밤',
      timeRange: '24:00 - 6:00',
      title: '나이트 엔터테인먼트',
      description: '밤시간의 휴식과 즐거움의 브랜드들',
      missions: [
        '엔터테인먼트 브랜드 촬영',
        '뷰티/케어 제품 브랜드 촬영',
        '수면 관련 브랜드 촬영'
      ],
      emoji: '🌙',
      color: '#5856D6',
      points: 250,
      completed: false,
      progress: 0,
      maxProgress: 3
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // 1분마다 업데이트

    // 미션 진행률 로드
    loadMissionProgress();

    return () => clearInterval(timer);
  }, []);

  // 화면 포커스 시 진행률 다시 로드
  useEffect(() => {
    // 컴포넌트가 마운트될 때 진행률을 로드
    loadMissionProgress();
  }, []);

  // 30초마다 진행률 새로고침 (실시간 업데이트) - 더 긴 간격으로 설정
  useEffect(() => {
    const interval = setInterval(() => {
      loadMissionProgress(true); // silent 모드로 실행
    }, 30000); // 30초로 늘림

    return () => clearInterval(interval);
  }, []);

  const loadMissionProgress = async (silent = false) => {
    try {
      const today = new Date().toDateString();
      const stepProgressKey = `stepMissionProgress_${today}`;
      
      
      const stepProgressData = await AsyncStorage.getItem(stepProgressKey);
      
      if (stepProgressData) {
        const stepProgress = JSON.parse(stepProgressData);
        if (!silent) {
          console.log('24시간 브랜드 - 로드된 단계별 진행률:', stepProgress);
        }
        
        setTimeSlotMissions(prevMissions => 
          prevMissions.map(mission => {
            const missionKey = `24hour_${mission.id}`;
            const missionSteps = stepProgress[missionKey] || {};
            
            if (!silent) {
              console.log(`미션 ${missionKey} 단계:`, missionSteps);
            }
            
            // 완료된 단계 수 계산
            const completedSteps = Object.values(missionSteps).filter(Boolean).length;
            const isCompleted = completedSteps >= 3; // 3단계 모두 완료
            
            if (!silent) {
              console.log(`미션 ${missionKey}: 완료 단계 ${completedSteps}/3, 완료 여부: ${isCompleted}`);
            }
            
            return {
              ...mission,
              progress: completedSteps,
              completed: isCompleted
            };
          })
        );
      } else {
        if (!silent) {
          console.log('24시간 브랜드 - 저장된 진행률이 없습니다.');
        }
      }
    } catch (error) {
      console.error('미션 진행률 로드 실패:', error);
    }
  };

  const getCurrentTimeSlot = () => {
    const hour = currentTime.getHours();
    if (hour >= 6 && hour < 12) return '아침';
    if (hour >= 12 && hour < 18) return '점심';
    if (hour >= 18 && hour < 24) return '저녁';
    return '밤';
  };

  const handleMissionStart = (mission: TimeSlotMission) => {
    const currentTimeSlot = getCurrentTimeSlot();
    
    if (mission.completed) {
      Alert.alert(
        '완료된 미션',
        `${mission.title}은 이미 완료된 미션입니다.\n다시 도전하시겠습니까?`,
        [
          { text: '취소', style: 'cancel' },
          { 
            text: '다시 도전하기', 
            onPress: () => startMission(mission)
          }
        ]
      );
    } else if (mission.timeSlot !== currentTimeSlot) {
      Alert.alert(
        '시간대 미션',
        `${mission.timeSlot} 미션은 ${mission.timeRange} 시간대에 진행할 수 있습니다.\n현재는 ${currentTimeSlot} 시간대입니다.`,
        [
          { text: '확인', style: 'default' },
          { 
            text: '미리 시작하기', 
            onPress: () => startMission(mission)
          }
        ]
      );
    } else {
      startMission(mission);
    }
  };

  const startMission = (mission: TimeSlotMission) => {
    // 시뮬레이션 카메라로 이동
    router.push({
      pathname: '/simulation-camera',
      params: {
        brandName: mission.title,
        brandPoints: Math.floor(mission.points / mission.maxProgress)
      }
    } as any);
  };

  const isCurrentTimeSlot = (timeSlot: string) => {
    return timeSlot === getCurrentTimeSlot();
  };

  const getTimeSlotStatus = (mission: TimeSlotMission) => {
    if (mission.completed) return '완료';
    if (isCurrentTimeSlot(mission.timeSlot)) return '진행 가능';
    return '대기 중';
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>24시간 브랜드</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 현재 시간 및 상태 */}
        <View style={styles.timeCard}>
          <Text style={styles.currentTime}>
            {currentTime.toLocaleTimeString('ko-KR', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: false 
            })}
          </Text>
          <Text style={styles.currentTimeSlot}>
            현재 {getCurrentTimeSlot()} 시간대
          </Text>
          <Text style={styles.timeDescription}>
            하루 24시간 동안 만나는 브랜드들을 수집해보세요!
          </Text>
        </View>

        {/* 시간대별 미션 카드들 */}
        <View style={styles.missionsContainer}>
          <Text style={styles.sectionTitle}>시간대별 미션</Text>
          
          {timeSlotMissions.map((mission) => (
            <TouchableOpacity
              key={mission.id}
              style={[
                styles.missionCard,
                isCurrentTimeSlot(mission.timeSlot) && styles.currentMissionCard,
                mission.completed && styles.completedMissionCard
              ]}
              onPress={() => handleMissionStart(mission)}
            >
              <View style={styles.missionHeader}>
                <View style={styles.missionTitleRow}>
                  <Text style={styles.missionEmoji}>{mission.emoji}</Text>
                  <View style={styles.missionInfo}>
                    <Text style={[styles.missionTitle, { color: mission.color }]}>
                      {mission.title}
                    </Text>
                    <Text style={styles.missionTimeRange}>{mission.timeRange}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: mission.color }]}>
                    <Text style={styles.statusText}>
                      {getTimeSlotStatus(mission)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.missionDescription}>{mission.description}</Text>
              </View>

              {/* 진행률 */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${(mission.progress / mission.maxProgress) * 100}%`,
                        backgroundColor: mission.color 
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>
                  {mission.progress}/{mission.maxProgress} 완료
                </Text>
              </View>

              {/* 미션 목록 */}
              <View style={styles.missionsList}>
                {mission.missions.map((missionText, index) => (
                  <View key={index.toString()} style={styles.missionItem}>
                    <Ionicons 
                      name="checkmark-circle" 
                      size={16} 
                      color={mission.progress > index ? mission.color : '#C7C7CC'} 
                    />
                    <Text style={[
                      styles.missionItemText,
                      mission.progress > index && styles.completedMissionText
                    ]}>
                      {missionText}
                    </Text>
                  </View>
                ))}
              </View>

              {/* 포인트 정보 */}
              <View style={styles.pointsContainer}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.pointsText}>+{mission.points}P</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* 통계 요약 */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>오늘의 진행 상황</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {timeSlotMissions.filter(m => m.completed).length}
              </Text>
              <Text style={styles.statLabel}>완료된 미션</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {timeSlotMissions.reduce((sum, m) => sum + m.progress, 0)}
              </Text>
              <Text style={styles.statLabel}>수집한 브랜드</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {timeSlotMissions
                  .filter(m => m.completed)
                  .reduce((sum, m) => sum + m.points, 0)}
              </Text>
              <Text style={styles.statLabel}>획득 포인트</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  timeCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentTime: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  currentTimeSlot: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  timeDescription: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  missionsContainer: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  missionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentMissionCard: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  completedMissionCard: {
    opacity: 0.7,
    backgroundColor: '#F8F9FA',
  },
  missionHeader: {
    marginBottom: 16,
  },
  missionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  missionEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  missionInfo: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  missionTimeRange: {
    fontSize: 14,
    color: '#8E8E93',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  missionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
  missionsList: {
    marginBottom: 16,
  },
  missionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  missionItemText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    flex: 1,
    lineHeight: 18,
  },
  completedMissionText: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  pointsText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
    marginLeft: 4,
  },
  statsContainer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
});

