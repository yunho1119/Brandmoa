import { Ionicons } from '@expo/vector-icons';
// @ts-ignore
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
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

interface BrandCategory {
  id: string;
  name: string;
  brands: string[];
}

const brandCategories: BrandCategory[] = [
  {
    id: 'fashion',
    name: '패션',
    brands: ['나이키', '아디다스', '구찌', '샤넬', '루이비통', '프라다', '버버리', '발렌시아가', '유니클로', '자라', 'H&M', '무신사']
  },
  {
    id: 'food',
    name: '음식',
    brands: ['스타벅스', '맥도날드', 'KFC', '버거킹', '롯데리아', '투썸플레이스', '이디야', '할리스', '서브웨이', '도미노피자', '배스킨라빈스', '던킨도너츠']
  },
  {
    id: 'tech',
    name: '테크',
    brands: ['애플', '삼성', 'LG', '소니', '마이크로소프트', '구글', 'HP', '델', '레노버', '화웨이', '샤오미', '원플러스']
  },
  {
    id: 'beauty',
    name: '뷰티',
    brands: ['올리브영', '세포라', '아모레퍼시픽', 'LG생활건강', '에스티로더', 'MAC', '디올', '랑콤', '이니스프리', '에뛰드', '미샤', '더페이스샵']
  },
  {
    id: 'lifestyle',
    name: '라이프스타일',
    brands: ['이케아', '무인양품', '다이소', '홈플러스', '이마트', '코스트코', '롯데마트', 'CU', 'GS25', '세븐일레븐', '현대백화점', '롯데백화점']
  },
  {
    id: 'entertainment',
    name: '엔터테인먼트',
    brands: ['넷플릭스', '유튜브', '디즈니플러스', '웨이브', '티빙', '카카오TV', '네이버TV', '아프리카TV', '트위치', '멜론', '지니', '플로']
  },
  {
    id: 'finance',
    name: '금융',
    brands: ['카카오뱅크', '토스', '신한은행', 'KB국민은행', '우리은행', '하나은행', 'NH농협', '삼성카드', '현대카드', 'BC카드', 'KB카드', '롯데카드']
  },
  {
    id: 'travel',
    name: '여행',
    brands: ['아고다', '부킹닷컴', '익스피디아', '호텔스닷컴', '야놀자', '여기어때', '에어비앤비', '대한항공', '아시아나항공', '제주항공', '진에어', 'KTX']
  },
  {
    id: 'education',
    name: '교육',
    brands: ['에듀윌', '해커스', 'YBM', '파고다', '시원스쿨', '에듀케이션', '메가스터디', '이투스', '대성마이맥', '비상교육', '천재교육', '웅진씽크빅']
  }
];

export default function BrandProfileSetupScreen() {
  const router = useRouter();
  const { updatePoints, completeBrandProfile } = usePoints();
  const [currentStep, setCurrentStep] = useState(1);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [answers, setAnswers] = useState({
    job: '',
    isStudent: false,
    studentLevel: '',
    hasChildren: false,
    childrenInfo: [] as any[],
    selectedCategories: [] as string[],
    selectedBrands: [] as string[],
    brandPreferences: {} as any,
    selectedGender: '',
    selectedAge: '',
    satisfactionRating: 0,
  });

  const totalSteps = 7; // 총 단계 수

  useEffect(() => {
    const progressPercentage = (currentStep / totalSteps) * 100;
    const timer = setTimeout(() => {
      setAnimatedProgress(progressPercentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [currentStep]);

  const handleJobSelection = (job: string) => {
    setAnswers(prev => ({ ...prev, job }));
    if (job === '학생') {
      setAnswers(prev => ({ ...prev, isStudent: true }));
      setCurrentStep(2);
    } else {
      setAnswers(prev => ({ ...prev, isStudent: false }));
      setCurrentStep(3);
    }
  };

  const handleStudentLevelSelection = (level: string) => {
    setAnswers(prev => ({ ...prev, studentLevel: level }));
    setCurrentStep(5); // 학생은 자녀 질문 건너뛰고 카테고리 선택으로
  };

  const handleChildrenSelection = (hasChildren: boolean) => {
    setAnswers(prev => ({ ...prev, hasChildren }));
    if (hasChildren) {
      setCurrentStep(4);
    } else {
      setCurrentStep(5);
    }
  };

  const handleChildInfo = (childInfo: any) => {
    setAnswers(prev => ({ 
      ...prev, 
      childrenInfo: [...prev.childrenInfo, childInfo] 
    }));
    setCurrentStep(5);
  };

  const handleCategorySelection = (categories: string[]) => {
    setAnswers(prev => ({ ...prev, selectedCategories: categories }));
    // 3개를 모두 선택했을 때만 자동으로 다음 단계로 이동하지 않음
    // 사용자가 직접 "다음" 버튼을 눌러야 함
  };

  const handleBrandSelection = (brandData: any) => {
    setAnswers(prev => ({ 
      ...prev, 
      brandPreferences: { ...prev.brandPreferences, ...brandData } 
    }));
    setCurrentStep(7);
  };

  const handleComplete = () => {
    // 100P 지급 및 완료 상태 업데이트
    updatePoints(100, '브랜드 프로필 설정 완료', 'mission');
    completeBrandProfile();
    
    // DNA 분석 알럿
    Alert.alert(
      '🎉 Brand 프로필 설정 완료!',
      '100P가 지급되었습니다!\n\n나의 브랜드 DNA 분석을 시작하겠습니다! 🧬✨',
      [
        {
          text: '분석 시작하기',
          onPress: () => {
            // DNA 분석 페이지로 이동
            router.replace('/ai-analysis-result');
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
        <Text style={styles.progressTitle}>Brand 프로필 설정</Text>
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
        <Text style={styles.rewardText}>완료시 100P 지급!</Text>
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>직업이 어떻게 되세요?</Text>
      <Text style={styles.questionSubtitle}>정확한 브랜드 추천을 위해 알려주세요</Text>
      
      <View style={styles.optionsContainer}>
        {['학생', '직장인', '자영업자', '프리랜서', '주부', '기타'].map((job) => (
          <TouchableOpacity
            key={job}
            style={[
              styles.optionButton,
              answers.job === job && styles.selectedOption
            ]}
            onPress={() => handleJobSelection(job)}
          >
            <Text style={[
              styles.optionText,
              answers.job === job && styles.selectedOptionText
            ]}>
              {job}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>학생이세요?</Text>
      <Text style={styles.questionSubtitle}>어떤 단계의 학생인지 알려주세요</Text>
      
      <View style={styles.optionsContainer}>
        {['초등학생', '중학생', '고등학생', '대학생'].map((level) => (
          <TouchableOpacity
            key={level}
            style={[
              styles.optionButton,
              answers.studentLevel === level && styles.selectedOption
            ]}
            onPress={() => handleStudentLevelSelection(level)}
          >
            <Text style={[
              styles.optionText,
              answers.studentLevel === level && styles.selectedOptionText
            ]}>
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>자녀가 있으신가요?</Text>
      <Text style={styles.questionSubtitle}>가족 구성을 고려한 브랜드를 추천해드려요</Text>
      
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.optionButton,
            answers.hasChildren === true && styles.selectedOption
          ]}
          onPress={() => handleChildrenSelection(true)}
        >
          <Text style={[
            styles.optionText,
            answers.hasChildren === true && styles.selectedOptionText
          ]}>
            네, 있어요
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.optionButton,
            answers.hasChildren === false && styles.selectedOption
          ]}
          onPress={() => handleChildrenSelection(false)}
        >
          <Text style={[
            styles.optionText,
            answers.hasChildren === false && styles.selectedOptionText
          ]}>
            아니요, 없어요
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>자녀 정보를 알려주세요</Text>
      <Text style={styles.questionSubtitle}>성별과 나이를 선택해주세요</Text>
      
      <View style={styles.childrenForm}>
        <View style={styles.genderSelection}>
          <Text style={styles.formLabel}>성별</Text>
          <View style={styles.genderButtons}>
            <TouchableOpacity 
              style={[
                styles.genderButton,
                answers.selectedGender === '남자' && styles.selectedGenderButton
              ]}
              onPress={() => setAnswers(prev => ({ ...prev, selectedGender: '남자' }))}
            >
              <Text style={[
                styles.genderButtonText,
                answers.selectedGender === '남자' && styles.selectedGenderButtonText
              ]}>남자</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.genderButton,
                answers.selectedGender === '여자' && styles.selectedGenderButton
              ]}
              onPress={() => setAnswers(prev => ({ ...prev, selectedGender: '여자' }))}
            >
              <Text style={[
                styles.genderButtonText,
                answers.selectedGender === '여자' && styles.selectedGenderButtonText
              ]}>여자</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.ageSelection}>
          <Text style={styles.formLabel}>나이</Text>
          <View style={styles.ageButtons}>
            {['1-3세', '4-7세', '8-13세', '14-19세', '20세 이상'].map((age) => (
              <TouchableOpacity 
                key={age} 
                style={[
                  styles.ageButton,
                  answers.selectedAge === age && styles.selectedAgeButton
                ]}
                onPress={() => setAnswers(prev => ({ ...prev, selectedAge: age }))}
              >
                <Text style={[
                  styles.ageButtonText,
                  answers.selectedAge === age && styles.selectedAgeButtonText
                ]}>{age}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {answers.selectedGender && answers.selectedAge && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => handleChildInfo({ gender: answers.selectedGender, age: answers.selectedAge })}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderStep5 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>관심있는 카테고리를 선택해주세요</Text>
      <Text style={styles.questionSubtitle}>정확히 3개를 선택해주세요 ({answers.selectedCategories.length}/3)</Text>
      
      <View style={styles.categoryGrid}>
        {brandCategories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryCard,
              answers.selectedCategories.includes(category.id) && styles.selectedCategory
            ]}
            onPress={() => {
              const selected = answers.selectedCategories;
              if (selected.includes(category.id)) {
                handleCategorySelection(selected.filter(id => id !== category.id));
              } else if (selected.length < 3) {
                handleCategorySelection([...selected, category.id]);
              }
            }}
          >
            <Text style={[
              styles.categoryText,
              answers.selectedCategories.includes(category.id) && styles.selectedCategoryText
            ]}>
              {category.name}
            </Text>
            {answers.selectedCategories.includes(category.id) && (
              <Ionicons name="checkmark-circle" size={20} color="#4A90E2" />
            )}
          </TouchableOpacity>
        ))}
      </View>
      
      {answers.selectedCategories.length === 3 && (
        <TouchableOpacity 
          style={styles.nextButton}
          onPress={() => setCurrentStep(6)}
        >
          <Text style={styles.nextButtonText}>다음</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderStep6 = () => {
    const selectedCategory = brandCategories.find(cat => 
      answers.selectedCategories.includes(cat.id)
    );
    
    return (
      <View style={styles.stepContainer}>
        <Text style={styles.questionTitle}>{selectedCategory?.name} 브랜드를 선택해주세요</Text>
        <Text style={styles.questionSubtitle}>정확히 3개를 선택해주세요 ({answers.selectedBrands.length}/3)</Text>
        
        <View style={styles.brandGrid}>
          {selectedCategory?.brands.map((brand) => (
            <TouchableOpacity
              key={brand}
              style={[
                styles.brandCard,
                answers.selectedBrands.includes(brand) && styles.selectedBrandCard
              ]}
              onPress={() => {
                const selected = answers.selectedBrands;
                if (selected.includes(brand)) {
                  setAnswers(prev => ({ 
                    ...prev, 
                    selectedBrands: selected.filter(b => b !== brand) 
                  }));
                } else if (selected.length < 3) {
                  setAnswers(prev => ({ 
                    ...prev, 
                    selectedBrands: [...selected, brand] 
                  }));
                }
              }}
            >
              <Text style={[
                styles.brandText,
                answers.selectedBrands.includes(brand) && styles.selectedBrandText
              ]}>{brand}</Text>
              {answers.selectedBrands.includes(brand) && (
                <Ionicons name="checkmark-circle" size={16} color="#4A90E2" style={styles.brandCheckIcon} />
              )}
            </TouchableOpacity>
          ))}
        </View>
        
        {answers.selectedBrands.length === 3 && (
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => setCurrentStep(7)}
          >
            <Text style={styles.nextButtonText}>다음</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderStep7 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.questionTitle}>브랜드 선호도를 알려주세요</Text>
      <Text style={styles.questionSubtitle}>선택한 각 브랜드에 대한 만족도와 개선점을 알려주세요</Text>
      
      <View style={styles.preferenceContainer}>
        {answers.selectedBrands.map((brand, index) => (
          <View key={brand} style={styles.brandPreferenceItem}>
            <Text style={styles.brandPreferenceTitle}>{index + 1}. {brand}</Text>
            
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>만족도</Text>
              <View style={styles.starRating}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity 
                    key={star}
                    onPress={() => setAnswers(prev => ({ 
                      ...prev, 
                      brandPreferences: { 
                        ...prev.brandPreferences, 
                        [brand]: { 
                          ...prev.brandPreferences[brand], 
                          satisfaction: star 
                        } 
                      } 
                    }))}
                  >
                    <Ionicons 
                      name={answers.brandPreferences[brand]?.satisfaction >= star ? "star" : "star-outline"} 
                      size={24} 
                      color="#FFD700" 
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>개선이 필요한 점</Text>
              <View style={styles.improvementOptions}>
                {['가격', '품질', '서비스', '배송', '디자인'].map((option) => (
                  <TouchableOpacity 
                    key={option} 
                    style={[
                      styles.improvementButton,
                      answers.brandPreferences[brand]?.improvements?.includes(option) && styles.selectedImprovementButton
                    ]}
                    onPress={() => {
                      const currentImprovements = answers.brandPreferences[brand]?.improvements || [];
                      const newImprovements = currentImprovements.includes(option)
                        ? currentImprovements.filter((imp: string) => imp !== option)
                        : [...currentImprovements, option];
                      
                      setAnswers(prev => ({ 
                        ...prev, 
                        brandPreferences: { 
                          ...prev.brandPreferences, 
                          [brand]: { 
                            ...prev.brandPreferences[brand], 
                            improvements: newImprovements 
                          } 
                        } 
                      }));
                    }}
                  >
                    <Text style={[
                      styles.improvementText,
                      answers.brandPreferences[brand]?.improvements?.includes(option) && styles.selectedImprovementText
                    ]}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        ))}
        
        {answers.selectedBrands.every(brand => 
          answers.brandPreferences[brand]?.satisfaction && 
          answers.brandPreferences[brand]?.improvements?.length > 0
        ) && (
          <TouchableOpacity 
            style={styles.completeButton}
            onPress={handleComplete}
          >
            <Text style={styles.completeButtonText}>설정 완료</Text>
            <Ionicons name="gift" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        )}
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
      case 7: return renderStep7();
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
          <Text style={styles.headerTitle}>Brand 프로필</Text>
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
  },
  rewardText: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600',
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
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    backgroundColor: '#FFFFFF',
  },
  selectedOption: {
    borderColor: '#4A90E2',
    backgroundColor: '#F0F7FF',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#4A90E2',
  },
  childrenForm: {
    gap: 20,
  },
  genderSelection: {
    gap: 12,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    alignItems: 'center',
  },
  genderButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  ageSelection: {
    gap: 12,
  },
  ageButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ageButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
  },
  ageButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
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
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  categoryCard: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedCategory: {
    borderColor: '#4A90E2',
    backgroundColor: '#F0F7FF',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  selectedCategoryText: {
    color: '#4A90E2',
  },
  selectedGenderButton: {
    backgroundColor: '#4A90E2',
  },
  selectedGenderButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectedAgeButton: {
    backgroundColor: '#4A90E2',
  },
  selectedAgeButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  brandCard: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    position: 'relative',
  },
  selectedBrandCard: {
    borderColor: '#4A90E2',
    backgroundColor: '#F0F7FF',
  },
  brandText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  selectedBrandText: {
    color: '#4A90E2',
    fontWeight: '600',
  },
  brandCheckIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  brandPreferenceItem: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  brandPreferenceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  selectedImprovementButton: {
    backgroundColor: '#4A90E2',
  },
  selectedImprovementText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  preferenceContainer: {
    gap: 24,
  },
  preferenceItem: {
    gap: 12,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  starRating: {
    flexDirection: 'row',
    gap: 8,
  },
  improvementOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  improvementButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
  },
  improvementText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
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
  