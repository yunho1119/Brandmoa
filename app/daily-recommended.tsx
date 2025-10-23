import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function DailyRecommendedScreen() {
  const { brand } = useLocalSearchParams();
  const { updatePoints, currentPoints, completedMissions, completeMission } = usePoints();
  const [missionInputs, setMissionInputs] = useState<{ [key: string]: string }>({});

  // 브랜드별 미션 데이터
  const getBrandMissions = (brandName: string) => {
    const missionData: { [key: string]: any } = {
      'starbucks': {
        name: '스타벅스',
        color: '#00704A',
        logo: '☕',
        missions: [
          {
            id: 'starbucks_1',
            title: '신메뉴 첫 맛 후기',
            description: '새로 출시된 메뉴를 주문하고 첫인상과 맛 평가를 솔직하게 작성해주세요',
            points: 150,
            icon: 'restaurant',
            type: 'review',
            requirement: '최소 50자 이상 작성'
          },
          {
            id: 'starbucks_2',
            title: '매장 분위기 사진',
            description: '스타벅스 매장의 인테리어나 특별한 공간을 사진으로 찍어 공유해주세요',
            points: 100,
            icon: 'camera',
            type: 'photo',
            requirement: '매장 내부 사진 1장 이상'
          },
          {
            id: 'starbucks_3',
            title: '바리스타 추천 메뉴',
            description: '바리스타에게 추천받은 메뉴나 숨은 꿀조합을 체험하고 공유해주세요',
            points: 120,
            icon: 'people',
            type: 'experience',
            requirement: '바리스타와의 대화 내용 포함'
          },
          {
            id: 'starbucks_4',
            title: 'MD 상품 리뷰',
            description: '스타벅스 텀블러, 머그컵 등 MD 상품을 구매하고 디자인과 실용성 평가',
            points: 130,
            icon: 'gift',
            type: 'product',
            requirement: '상품 사진과 사용 후기'
          },
          {
            id: 'starbucks_5',
            title: '스타벅스 이벤트 참여',
            description: '진행 중인 이벤트나 프로모션에 참여하고 혜택과 만족도 공유',
            points: 110,
            icon: 'star',
            type: 'event',
            requirement: '이벤트 인증샷 필수'
          }
        ]
      },
      'nike': {
        name: '나이키',
        color: '#000000',
        logo: '👟',
        missions: [
          {
            id: 'nike_1',
            title: '신발 착용 후기',
            description: '새로 구매한 나이키 신발의 착용감, 디자인, 기능성을 상세히 리뷰해주세요',
            points: 180,
            icon: 'fitness',
            type: 'review',
            requirement: '착용 사진과 상세 후기'
          },
          {
            id: 'nike_2',
            title: '운동 퍼포먼스 테스트',
            description: '나이키 제품을 착용하고 운동할 때의 성능과 편의성을 테스트해주세요',
            points: 160,
            icon: 'barbell',
            type: 'performance',
            requirement: '운동 영상 또는 사진'
          },
          {
            id: 'nike_3',
            title: '스타일링 코디',
            description: '나이키 아이템을 활용한 스포츠웨어 코디나 스트릿 패션 연출을 공유',
            points: 140,
            icon: 'shirt',
            type: 'styling',
            requirement: '전신 코디 사진'
          },
          {
            id: 'nike_4',
            title: '매장 쇼핑 경험',
            description: '나이키 매장에서의 쇼핑 경험과 직원 서비스, 매장 분위기 평가',
            points: 120,
            icon: 'storefront',
            type: 'experience',
            requirement: '매장 방문 인증'
          },
          {
            id: 'nike_5',
            title: '브랜드 스토리 공유',
            description: '나이키와 관련된 개인적인 추억이나 브랜드에 대한 애정을 표현',
            points: 200,
            icon: 'heart',
            type: 'story',
            requirement: '진정성 있는 스토리텔링'
          }
        ]
      },
      'chanel': {
        name: '샤넬',
        color: '#000000',
        logo: '💄',
        missions: [
          {
            id: 'chanel_1',
            title: '향수 체험 후기',
            description: '샤넬 향수를 매장에서 체험하고 향의 특징과 지속력을 상세히 리뷰',
            points: 200,
            icon: 'flower',
            type: 'fragrance',
            requirement: '향수 정보와 개인 느낌'
          },
          {
            id: 'chanel_2',
            title: '메이크업 시연 체험',
            description: '샤넬 부티크에서 메이크업 서비스를 받고 제품 품질과 서비스 만족도 평가',
            points: 250,
            icon: 'brush',
            type: 'makeup',
            requirement: '메이크업 전후 사진'
          },
          {
            id: 'chanel_3',
            title: '럭셔리 패키징 리뷰',
            description: '샤넬 제품의 패키징 디자인과 언박싱 경험의 특별함을 공유',
            points: 150,
            icon: 'gift',
            type: 'unboxing',
            requirement: '언박싱 과정 사진'
          },
          {
            id: 'chanel_4',
            title: '부티크 방문 경험',
            description: '샤넬 부티크의 인테리어, 분위기, VIP 서비스 경험을 상세히 소개',
            points: 180,
            icon: 'storefront',
            type: 'boutique',
            requirement: '부티크 분위기 사진'
          },
          {
            id: 'chanel_5',
            title: '한정판 제품 리뷰',
            description: '샤넬의 한정판이나 시즌 컬렉션 제품에 대한 희소성과 가치 평가',
            points: 300,
            icon: 'diamond',
            type: 'limited',
            requirement: '제품 인증과 상세 리뷰'
          }
        ]
      }
    };
    
    return missionData[brandName] || null;
  };

  const brandData = getBrandMissions(brand as string);

  const handleMissionComplete = (missionId: string, points: number) => {
    const inputText = missionInputs[missionId] || '';
    
    if (completedMissions.includes(missionId)) {
      Alert.alert('알림', '이미 완료한 미션입니다.');
      return;
    }

    if (inputText.length < 20) {
      Alert.alert('알림', '미션 내용을 더 자세히 작성해주세요. (최소 20자)');
      return;
    }

    // Context를 통해 미션 완료 처리
    completeMission(missionId);
    const mission = missions.find(m => m.id === missionId);
    updatePoints(points, mission?.title || '추천 미션 완료', 'mission');
    
    Alert.alert(
      '미션 완료! 🎉',
      `${points}P가 적립되었습니다!\n브랜드가 매우 좋아할 후기네요!`,
      [{ text: '확인' }]
    );
  };

  const handleInputChange = (missionId: string, text: string) => {
    setMissionInputs({
      ...missionInputs,
      [missionId]: text
    });
  };

  if (!brandData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>브랜드 정보를 찾을 수 없습니다.</Text>
      </SafeAreaView>
    );
  }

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
        <Text style={styles.headerTitle}>{brandData.name} 미션</Text>
        <View style={styles.placeholder} />
      </View>

      {/* 브랜드 정보 */}
      <View style={[styles.brandInfo, { backgroundColor: brandData.color }]}>
        <Text style={styles.brandLogo}>{brandData.logo}</Text>
        <Text style={styles.brandName}>{brandData.name}</Text>
        <Text style={styles.brandDescription}>
          {brandData.name}에서 요청하는 특별한 미션을 완료하고{'\n'}브랜드와 소통해보세요!
        </Text>
        <View style={styles.rewardInfo}>
          <Ionicons name="diamond" size={16} color="#FFD700" />
          <Text style={styles.rewardText}>
            고품질 미션으로 높은 포인트 획득 가능!
          </Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 미션 리스트 */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>브랜드 요청 미션</Text>
          <Text style={styles.sectionSubtitle}>
            브랜드가 직접 요청한 미션입니다. 성실히 참여해주세요!
          </Text>
          
          {brandData.missions.map((mission: any) => {
            const isCompleted = completedMissions.includes(mission.id);
            
            return (
              <View key={mission.id} style={[styles.missionCard, isCompleted && styles.completedCard]}>
                <View style={styles.missionHeader}>
                  <View style={[styles.missionIcon, { backgroundColor: brandData.color }]}>
                    <Ionicons name={mission.icon} size={20} color="#FFFFFF" />
                  </View>
                  <View style={styles.missionInfo}>
                    <Text style={[styles.missionTitle, isCompleted && styles.completedText]}>
                      {mission.title}
                    </Text>
                    <View style={styles.pointsBadge}>
                      <Ionicons name="diamond" size={12} color="#FFD700" />
                      <Text style={styles.pointsText}>{mission.points}P</Text>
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
                
                <View style={styles.requirementBox}>
                  <Ionicons name="information-circle" size={14} color="#666" />
                  <Text style={styles.requirementText}>{mission.requirement}</Text>
                </View>

                {!isCompleted && (
                  <View style={styles.inputSection}>
                    <Text style={styles.inputLabel}>미션 수행 내용</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="미션을 수행하고 상세한 후기를 작성해주세요..."
                      value={missionInputs[mission.id] || ''}
                      onChangeText={(text) => handleInputChange(mission.id, text)}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                    />
                    <Text style={styles.charCount}>
                      {(missionInputs[mission.id] || '').length}/20자 (최소)
                    </Text>
                  </View>
                )}

                <TouchableOpacity 
                  style={[
                    styles.missionButton, 
                    isCompleted ? styles.completedButton : { backgroundColor: brandData.color }
                  ]}
                  onPress={() => handleMissionComplete(mission.id, mission.points)}
                  disabled={isCompleted}
                >
                  <Text style={styles.buttonText}>
                    {isCompleted ? '완료됨' : '미션 완료'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* 브랜드 혜택 안내 */}
        <View style={styles.benefitSection}>
          <Text style={styles.benefitTitle}>🎁 브랜드 특별 혜택</Text>
          <View style={styles.benefitList}>
            <Text style={styles.benefitItem}>• 고품질 미션 완료 시 높은 포인트 적립</Text>
            <Text style={styles.benefitItem}>• 브랜드 직접 소통을 통한 특별한 경험</Text>
            <Text style={styles.benefitItem}>• 우수 리뷰어 선정 시 추가 혜택 제공</Text>
            <Text style={styles.benefitItem}>• 신제품 출시 시 우선 체험 기회</Text>
          </View>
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
  brandInfo: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  brandLogo: {
    fontSize: 60,
    marginBottom: 12,
  },
  brandName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  brandDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
    opacity: 0.9,
  },
  rewardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  rewardText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  missionSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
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
    marginBottom: 24,
    lineHeight: 20,
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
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
    marginBottom: 16,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  completedText: {
    color: '#999',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#6366F1',
    borderRadius: 12,
    alignSelf: 'flex-start',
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
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 16,
  },
  requirementBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
    gap: 6,
  },
  requirementText: {
    fontSize: 12,
    color: '#4A90E2',
    flex: 1,
  },
  inputSection: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
    height: 100,
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 4,
  },
  missionButton: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  benefitSection: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  benefitList: {
    gap: 8,
  },
  benefitItem: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 20,
  },
});
