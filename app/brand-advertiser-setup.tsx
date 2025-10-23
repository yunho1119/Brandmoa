import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function BrandAdvertiserSetupScreen() {
  const { updatePoints, completeBrandAdvertiser, setBrandAdvertiserData } = usePoints();
  const [currentStep, setCurrentStep] = useState(1);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [answers, setAnswers] = useState({
    dailyAdsCount: 0,
    preferredBrands: '',
    allowSpecialDeals: false,
    selectedTimeSlots: [] as string[],
    categoryPriorities: [] as string[],
    selectedCategoryBrands: {} as { [key: string]: string[] },
    additionalSettings: [] as any[],
  });

  const totalSteps = 6; // 총 단계 수

  useEffect(() => {
    const progressPercentage = (currentStep / totalSteps) * 100;
    const timer = setTimeout(() => {
      setAnimatedProgress(progressPercentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [currentStep]);

  const handleComplete = () => {
    // 200P 지급 및 완료 상태 업데이트
    updatePoints(200, '브랜드 광고주 설정 완료', 'mission');
    completeBrandAdvertiser();
    
    // 브랜드 광고주 데이터 저장
    setBrandAdvertiserData({
      dailyAdsCount: answers.dailyAdsCount,
      preferredBrands: answers.preferredBrands,
      allowSpecialDeals: answers.allowSpecialDeals,
      selectedTimeSlots: answers.selectedTimeSlots,
      categoryPriorities: answers.categoryPriorities,
      selectedCategoryBrands: answers.selectedCategoryBrands,
      additionalSettings: answers.additionalSettings,
      completedAt: new Date().toISOString()
    });
    
    // DNA 분석 알럿
    Alert.alert(
      '🎉 Brand 광고주 설정 완료!',
      '200P가 지급되었습니다!\n\n나의 브랜드 DNA 분석을 업데이트하겠습니다! 🧬✨\n맞춤형 브랜드 광고도 시작됩니다! 🚀',
      [
        {
          text: '분석 업데이트하기',
          onPress: () => {
            // 생각하는 알럿 표시
            Alert.alert(
              '🧠 분석 중...',
              '브랜드 DNA를 업데이트하고 있습니다.\n잠시만 기다려주세요!',
              [],
              { cancelable: false }
            );
            
            // 3초 후 DNA 분석 페이지로 이동
            setTimeout(() => {
              router.replace('/ai-analysis-result');
            }, 3000);
          }
        }
      ]
    );
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressTitle}>Brand 광고주 설정</Text>
        <Text style={styles.progressStep}>{currentStep}/{totalSteps}</Text>
      </View>
      
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBarBackground}>
          <View 
            style={[
              styles.progressBar, 
              { width: `${animatedProgress}%` }
            ]} 
          />
        </View>
        <View style={[styles.rocketIcon, { left: `${Math.max(animatedProgress - 3, 0)}%` }]}>
          <Text style={styles.rocketEmoji}>🚀</Text>
        </View>
      </View>
      
      <View style={styles.rewardInfo}>
        <Ionicons name="gift-outline" size={16} color="#FF6B00" />
        <Text style={styles.rewardText}>완료시 200P 지급!</Text>
      </View>
      
      <View style={styles.funnyNote}>
        <Text style={styles.funnyNoteText}>
          💡 브랜드 광고를 많이 볼수록 리워드는 올라가지만...
        </Text>
        <Text style={styles.funnyNoteText}>
          조금 귀찮을 수도 있어요! 😅
        </Text>
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>하루에 원하는 브랜드 소통 개수는?</Text>
      <Text style={styles.questionSubtitle}>
        더 많이 볼수록 포인트도 많이! 하지만 적당히가 좋죠 😉
      </Text>
      
      <View style={styles.adsCountContainer}>
        <View style={styles.adsCountSlider}>
          <Text style={styles.adsCountLabel}>5개</Text>
          <View style={styles.sliderContainer}>
            {[5, 7, 10, 12, 15].map((count) => (
              <TouchableOpacity
                key={count}
                style={[
                  styles.sliderDot,
                  answers.dailyAdsCount === count && styles.selectedSliderDot
                ]}
                onPress={() => setAnswers(prev => ({ ...prev, dailyAdsCount: count }))}
              >
                <Text style={[
                  styles.sliderDotText,
                  answers.dailyAdsCount === count && styles.selectedSliderDotText
                ]}>
                  {count}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.adsCountLabel}>15개</Text>
        </View>
        
        {answers.dailyAdsCount > 0 && (
          <View style={styles.rewardPreview}>
            <Text style={styles.rewardPreviewText}>
              예상 일일 포인트: {answers.dailyAdsCount * 10}P
            </Text>
            <Text style={styles.rewardPreviewSubtext}>
              {answers.dailyAdsCount > 10 ? '와! 포인트 부자가 되시겠어요! 💰' : '적당한 선택이네요! 👍'}
            </Text>
          </View>
        )}
        
        {answers.dailyAdsCount > 0 && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => setCurrentStep(2)}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderStep2 = () => {
    const popularBrands = [
      '나이키', '스타벅스', '애플', '삼성', '맥도날드',
      '구찌', '샤넬', '넷플릭스', '카카오', '네이버'
    ];

    return (
      <View style={styles.stepContainer}>
        <Text style={styles.questionTitle}>원하는 브랜드가 있나요?</Text>
        <Text style={styles.questionSubtitle}>
          특별히 관심있는 브랜드를 알려주세요! 우선적으로 보여드릴게요 ✨
        </Text>
        
        <View style={styles.brandSelectionContainer}>
          <Text style={styles.sectionLabel}>인기 브랜드에서 선택</Text>
          <View style={styles.popularBrandsGrid}>
            {popularBrands.map((brand) => (
              <TouchableOpacity
                key={brand}
                style={[
                  styles.popularBrandButton,
                  answers.preferredBrands.includes(brand) && styles.selectedPopularBrand
                ]}
                onPress={() => {
                  const currentBrands = answers.preferredBrands.split(',').map(b => b.trim()).filter(b => b);
                  if (currentBrands.includes(brand)) {
                    const newBrands = currentBrands.filter(b => b !== brand);
                    setAnswers(prev => ({ ...prev, preferredBrands: newBrands.join(', ') }));
                  } else {
                    const newBrands = [...currentBrands, brand];
                    setAnswers(prev => ({ ...prev, preferredBrands: newBrands.join(', ') }));
                  }
                }}
              >
                <Text style={[
                  styles.popularBrandText,
                  answers.preferredBrands.includes(brand) && styles.selectedPopularBrandText
                ]}>{brand}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <Text style={styles.sectionLabel}>또는 직접 입력</Text>
          <TextInput
            style={styles.textInput}
            placeholder="예: 유니클로, 이디야, 롯데마트..."
            placeholderTextColor="#999"
            value={answers.preferredBrands}
            onChangeText={(text) => setAnswers(prev => ({ ...prev, preferredBrands: text }))}
            multiline
            numberOfLines={3}
          />
          
          <View style={styles.inputHint}>
            <Ionicons name="bulb-outline" size={16} color="#FF9500" />
            <Text style={styles.inputHintText}>
              여러 브랜드는 쉼표(,)로 구분해서 적어주세요
            </Text>
          </View>
          
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => setCurrentStep(3)}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>특별한 딜을 받고 싶으세요?</Text>
      <Text style={styles.questionSubtitle}>
        브랜드가 회원님께만 특별한 상품을 제안할 수 있도록 설정할까요? 🎁
      </Text>
      
      <View style={styles.dealOptionsContainer}>
        <TouchableOpacity
          style={[
            styles.dealOption,
            answers.allowSpecialDeals === true && styles.selectedDealOption
          ]}
          onPress={() => setAnswers(prev => ({ ...prev, allowSpecialDeals: true }))}
        >
          <View style={styles.dealOptionHeader}>
            <Ionicons name="gift" size={24} color="#4A90E2" />
            <Text style={styles.dealOptionTitle}>네, 받고 싶어요!</Text>
          </View>
          <Text style={styles.dealOptionDesc}>
            브랜드별 맞춤 할인, 신상품 우선 구매 등 특별한 혜택을 받아보세요
          </Text>
          <View style={styles.dealBenefits}>
            <Text style={styles.dealBenefit}>• 개인 맞춤 할인 쿠폰</Text>
            <Text style={styles.dealBenefit}>• 신상품 사전 공개</Text>
            <Text style={styles.dealBenefit}>• VIP 이벤트 초대</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.dealOption,
            answers.allowSpecialDeals === false && styles.selectedDealOption
          ]}
          onPress={() => setAnswers(prev => ({ ...prev, allowSpecialDeals: false }))}
        >
          <View style={styles.dealOptionHeader}>
            <Ionicons name="shield-outline" size={24} color="#666" />
            <Text style={styles.dealOptionTitle}>아니요, 괜찮아요</Text>
          </View>
          <Text style={styles.dealOptionDesc}>
            일반적인 브랜드 정보만 받아보겠습니다
          </Text>
        </TouchableOpacity>
        
        {(answers.allowSpecialDeals === true || answers.allowSpecialDeals === false) && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => setCurrentStep(4)}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderStep4 = () => {
    const timeSlots = [
      { id: 'morning', label: '오전 (9시-12시)', emoji: '🌅', desc: '하루를 시작하며' },
      { id: 'lunch', label: '점심시간 (12시-2시)', emoji: '🍽️', desc: '식사 시간에' },
      { id: 'afternoon', label: '오후 (2시-6시)', emoji: '☀️', desc: '오후 휴식시간에' },
      { id: 'evening', label: '저녁 (6시-9시)', emoji: '🌆', desc: '퇴근 후 여유롭게' },
      { id: 'night', label: '밤 (9시-11시)', emoji: '🌙', desc: '하루를 마무리하며' }
    ];

    return (
      <View style={styles.stepContainer}>
        <Text style={styles.questionTitle}>브랜드 알림 시간대를 설정해주세요</Text>
        <Text style={styles.questionSubtitle}>
          언제 브랜드 소식을 받고 싶으신가요? (여러 개 선택 가능) ⏰
        </Text>
        
        <View style={styles.timeSlotContainer}>
          {timeSlots.map((timeSlot) => (
            <TouchableOpacity
              key={timeSlot.id}
              style={[
                styles.timeSlotButton,
                answers.selectedTimeSlots.includes(timeSlot.id) && styles.selectedTimeSlot
              ]}
              onPress={() => {
                const selected = answers.selectedTimeSlots;
                if (selected.includes(timeSlot.id)) {
                  setAnswers(prev => ({
                    ...prev,
                    selectedTimeSlots: selected.filter(id => id !== timeSlot.id)
                  }));
                } else {
                  setAnswers(prev => ({
                    ...prev,
                    selectedTimeSlots: [...selected, timeSlot.id]
                  }));
                }
              }}
            >
              <View style={styles.timeSlotLeft}>
                <Text style={styles.timeSlotEmoji}>{timeSlot.emoji}</Text>
                <View>
                  <Text style={styles.timeSlotLabel}>{timeSlot.label}</Text>
                  <Text style={styles.timeSlotDesc}>{timeSlot.desc}</Text>
                </View>
              </View>
              <View style={[
                styles.checkBox,
                answers.selectedTimeSlots.includes(timeSlot.id) && styles.checkedBox
              ]}>
                {answers.selectedTimeSlots.includes(timeSlot.id) && (
                  <Ionicons name="checkmark" size={16} color="#000000" />
                )}
              </View>
            </TouchableOpacity>
          ))}
          
          {answers.selectedTimeSlots.length > 0 && (
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={() => setCurrentStep(5)}
            >
              <Text style={styles.nextButtonText}>다음</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const renderStep5 = () => {
    const categories = [
      { 
        id: 'fashion', 
        name: '패션/뷰티', 
        emoji: '👗', 
        color: '#FF6B9D',
        brands: ['나이키', '아디다스', '구찌', '샤넬', '유니클로']
      },
      { 
        id: 'food', 
        name: '음식/카페', 
        emoji: '🍔', 
        color: '#FF9500',
        brands: ['스타벅스', '맥도날드', 'KFC', '버거킹', '롯데리아']
      },
      { 
        id: 'tech', 
        name: '테크/가전', 
        emoji: '📱', 
        color: '#007AFF',
        brands: ['애플', '삼성', 'LG', '소니', '마이크로소프트']
      },
      { 
        id: 'lifestyle', 
        name: '라이프스타일', 
        emoji: '🏠', 
        color: '#34C759',
        brands: ['이케아', '무인양품', '다이소', '홈플러스', '이마트']
      },
      { 
        id: 'travel', 
        name: '여행/레저', 
        emoji: '✈️', 
        color: '#AF52DE',
        brands: ['아고다', '부킹닷컴', '야놀자', '여기어때', '에어비앤비']
      }
    ];

    return (
      <View style={styles.stepContainer}>
        <Text style={styles.questionTitle}>브랜드 카테고리 우선순위</Text>
        <Text style={styles.questionSubtitle}>
          어떤 종류의 브랜드를 더 자주 보고 싶으신가요? 카테고리를 눌러 브랜드를 확인해보세요! 📱
        </Text>
        
        <View style={styles.priorityContainer}>
          {categories.map((category, index) => (
            <View key={category.id} style={styles.categoryItemContainer}>
              <TouchableOpacity 
                style={styles.priorityItem}
                onPress={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
              >
                <View style={styles.priorityRank}>
                  <Text style={styles.priorityRankText}>{index + 1}</Text>
                </View>
                <View style={[styles.priorityIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.priorityEmoji}>{category.emoji}</Text>
                </View>
                <Text style={styles.priorityName}>{category.name}</Text>
                <Ionicons 
                  name={expandedCategory === category.id ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#999" 
                />
              </TouchableOpacity>
              
              {expandedCategory === category.id && (
                <View style={styles.categoryBrands}>
                  <Text style={styles.categoryBrandsTitle}>
                    대표 브랜드 (선택한 브랜드: {answers.selectedCategoryBrands[category.id]?.length || 0}개)
                  </Text>
                  <View style={styles.categoryBrandsList}>
                    {category.brands.map((brand) => {
                      const isSelected = answers.selectedCategoryBrands[category.id]?.includes(brand) || false;
                      return (
                        <TouchableOpacity 
                          key={brand} 
                          style={[
                            styles.categoryBrandItem,
                            isSelected && styles.selectedCategoryBrandItem
                          ]}
                          onPress={() => {
                            const currentSelected = answers.selectedCategoryBrands[category.id] || [];
                            let newSelected;
                            
                            if (isSelected) {
                              newSelected = currentSelected.filter(b => b !== brand);
                            } else {
                              newSelected = [...currentSelected, brand];
                            }
                            
                            setAnswers(prev => ({
                              ...prev,
                              selectedCategoryBrands: {
                                ...prev.selectedCategoryBrands,
                                [category.id]: newSelected
                              }
                            }));
                          }}
                        >
                          <Text style={[
                            styles.categoryBrandText,
                            isSelected && styles.selectedCategoryBrandText
                          ]}>{brand}</Text>
                          {isSelected && (
                            <Ionicons name="checkmark-circle" size={14} color="#4A90E2" style={styles.brandCheckmark} />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}
            </View>
          ))}
          
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => setCurrentStep(6)}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderStep6 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>마지막 단계예요! 🎉</Text>
      <Text style={styles.questionSubtitle}>
        브랜드 광고 설정을 완료하고 200P를 받아보세요!
      </Text>
      
      <View style={styles.summaryContainer}>
        <View style={styles.summaryItem}>
          <Ionicons name="calendar-outline" size={20} color="#4A90E2" />
          <Text style={styles.summaryText}>
            하루 {answers.dailyAdsCount}개의 브랜드 소통
          </Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Ionicons name="heart-outline" size={20} color="#4A90E2" />
          <Text style={styles.summaryText}>
            {answers.preferredBrands || '모든 브랜드'} 우선 표시
          </Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Ionicons name="gift-outline" size={20} color="#4A90E2" />
          <Text style={styles.summaryText}>
            특별 딜 {answers.allowSpecialDeals ? '허용' : '비허용'}
          </Text>
        </View>
        
        <View style={styles.rewardSummary}>
          <Text style={styles.rewardSummaryTitle}>예상 월 수익</Text>
          <Text style={styles.rewardSummaryAmount}>
            {(answers.dailyAdsCount * 10 * 30).toLocaleString()}P
          </Text>
          <Text style={styles.rewardSummaryDesc}>
            매일 꾸준히 하면 이만큼! 💰
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.completeButton}
          onPress={handleComplete}
        >
          <Text style={styles.completeButtonText}>설정 완료하고 200P 받기</Text>
          <Ionicons name="gift" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      case 6: return renderStep6();
      default: return renderStep1();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={goToPreviousStep}
          >
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Brand 광고주 설정</Text>
          <Text style={styles.stepIndicator}>단계 {currentStep}/{totalSteps}</Text>
        </View>

        {/* 진행바 */}
        {renderProgressBar()}

        {/* 현재 단계 */}
        {renderCurrentStep()}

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
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  stepIndicator: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  progressContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  progressStep: {
    fontSize: 14,
    color: '#666',
  },
  progressBarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  rocketIcon: {
    position: 'absolute',
    top: -8,
    transform: [{ translateX: -12 }],
    zIndex: 1,
  },
  rocketEmoji: {
    fontSize: 20,
  },
  rewardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
  },
  rewardText: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600',
  },
  funnyNote: {
    backgroundColor: '#FFF9E6',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#FF9500',
  },
  funnyNoteText: {
    fontSize: 12,
    color: '#FF9500',
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '500',
  },
  brandSelectionContainer: {
    gap: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  popularBrandsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  popularBrandButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  selectedPopularBrand: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  popularBrandText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  selectedPopularBrandText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectedTimeSlot: {
    backgroundColor: '#F0F7FF',
    borderColor: '#4A90E2',
  },
  checkedBox: {
    backgroundColor: '#FFFFFF',
    borderColor: '#4A90E2',
  },
  categoryItemContainer: {
    marginBottom: 12,
  },
  categoryBrands: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    marginLeft: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#4A90E2',
  },
  categoryBrandsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  categoryBrandsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  categoryBrandItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  selectedCategoryBrandItem: {
    backgroundColor: '#F0F7FF',
    borderColor: '#4A90E2',
  },
  categoryBrandText: {
    fontSize: 11,
    color: '#333',
    fontWeight: '500',
  },
  selectedCategoryBrandText: {
    color: '#4A90E2',
    fontWeight: '600',
  },
  brandCheckmark: {
    marginLeft: 2,
  },
  stepContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
  },
  questionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  questionSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  adsCountContainer: {
    gap: 24,
  },
  adsCountSlider: {
    alignItems: 'center',
    gap: 16,
  },
  adsCountLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  sliderContainer: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
  sliderDot: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  selectedSliderDot: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  sliderDotText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  selectedSliderDotText: {
    color: '#FFFFFF',
  },
  rewardPreview: {
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  rewardPreviewText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
  rewardPreviewSubtext: {
    fontSize: 12,
    color: '#666',
  },
  nextButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  textInputContainer: {
    gap: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#333',
    textAlignVertical: 'top',
    minHeight: 100,
  },
  inputHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  inputHintText: {
    fontSize: 12,
    color: '#FF9500',
  },
  dealOptionsContainer: {
    gap: 16,
  },
  dealOption: {
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 20,
    gap: 12,
  },
  selectedDealOption: {
    borderColor: '#4A90E2',
    backgroundColor: '#F0F7FF',
  },
  dealOptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dealOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  dealOptionDesc: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  dealBenefits: {
    gap: 4,
  },
  dealBenefit: {
    fontSize: 12,
    color: '#4A90E2',
    lineHeight: 16,
  },
  timeSlotContainer: {
    gap: 12,
  },
  timeSlotButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  timeSlotLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  timeSlotEmoji: {
    fontSize: 20,
  },
  timeSlotLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  timeSlotDesc: {
    fontSize: 12,
    color: '#666',
  },
  checkBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityContainer: {
    gap: 12,
  },
  priorityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    gap: 12,
  },
  priorityRank: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityRankText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  priorityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityEmoji: {
    fontSize: 16,
  },
  priorityName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  dragHandle: {
    padding: 4,
  },
  summaryContainer: {
    gap: 20,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  rewardSummary: {
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  rewardSummaryTitle: {
    fontSize: 14,
    color: '#666',
  },
  rewardSummaryAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A90E2',
  },
  rewardSummaryDesc: {
    fontSize: 12,
    color: '#666',
  },
  completeButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomSpacing: {
    height: 40,
  },
});

    