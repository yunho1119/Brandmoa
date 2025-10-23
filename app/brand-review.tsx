import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';
import { CapturesRepo } from '../lib/db/sqlite';
import { deletePermanent } from '../lib/db/storage';

export default function BrandReviewScreen() {
  const { id, name, category, photoId, from, brandName } = useLocalSearchParams();
  const { updatePoints, currentPoints, completeReview, getReviewData } = usePoints();
  
  // 평가 상태
  const [satisfaction, setSatisfaction] = useState(0);
  const [repurchase, setRepurchase] = useState(0);
  const [review, setReview] = useState(0);
  const [purchaseDate, setPurchaseDate] = useState('');
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isAlreadyCompleted, setIsAlreadyCompleted] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const undoTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [showUndo, setShowUndo] = useState(false);
  const [deletedPayload, setDeletedPayload] = useState<{ id?: number; uri?: string } | null>(null);

  // photoId가 변경될 때마다 기존 리뷰 데이터 로드
  useEffect(() => {
    if (photoId) {
      const existingReview = getReviewData(photoId as string);
      if (existingReview) {
        setSatisfaction(existingReview.satisfaction || 0);
        setRepurchase(existingReview.repurchase || 0);
        setReview(existingReview.review || 0);
        setPurchaseDate(existingReview.purchaseDate || '');
        setPurchaseAmount(existingReview.purchaseAmount || '');
        setIsAlreadyCompleted(true);
      } else {
        setSatisfaction(0);
        setRepurchase(0);
        setReview(0);
        setPurchaseDate('');
        setPurchaseAmount('');
        setIsAlreadyCompleted(false);
      }
    }
  }, [photoId, getReviewData]);

  // 평가 완료 여부 체크
  const isCompleted = satisfaction > 0 && repurchase > 0 && review > 0 && purchaseDate && purchaseAmount;

  // 별점 렌더링
  const renderStars = (rating: number, setRating: (rating: number) => void) => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => setRating(star)}
            style={styles.starButton}
          >
            <Ionicons
              name={star <= rating ? "star" : "star-outline"}
              size={32}
              color={star <= rating ? "#FFD700" : "#DDD"}
            />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  // 날짜 생성 (최근 30일)
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  // 평가 완료 처리
  const handleComplete = () => {
    if (!isCompleted) {
      Alert.alert('알림', '모든 항목을 입력해주세요.');
      return;
    }

    // 리뷰 데이터 저장
    const reviewData = {
      satisfaction,
      repurchase,
      review,
      purchaseDate,
      purchaseAmount,
      completedAt: new Date().toISOString(),
    };
    completeReview(photoId as string, reviewData);
    setIsAlreadyCompleted(true); // 완료 상태 업데이트

    // updatePoints 호출 제거 - completeReview에서 자동으로 활동 기록 추가
    Alert.alert(
      '평가 완료! 🎉',
      '100P가 적립되었습니다!\n소중한 의견 감사합니다.',
      [
        {
          text: '확인',
          onPress: () => {
            // 페이지에 머물기 위해 아무것도 하지 않음
            // 상태가 업데이트되어 "평가 완료됨 ✓" 버튼이 표시됨
          }
        }
      ]
    );
  };

  // 광고 보기
  const handleViewAd = () => {
    updatePoints(50, '광고 시청', 'ad');
    Alert.alert('광고 시청 완료! 📺', '50P가 추가 적립되었습니다!');
  };

  // 카카오톡 공유
  const shareToKakao = () => {
    Alert.alert('카카오톡 공유', `${name} 제품을 카카오톡으로 공유했습니다!`);
  };

  // 페이스북 공유
  const shareToFacebook = () => {
    Alert.alert('페이스북 공유', `${name} 제품을 페이스북으로 공유했습니다!`);
  };

  // URL 공유
  const shareUrl = async () => {
    try {
      await Share.share({
        message: `${name} 제품 리뷰를 확인해보세요! 정말 좋은 제품이에요! 😊`,
        title: `${name} 제품 리뷰`,
      });
    } catch (error) {
      console.error('공유 오류:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => {
            if (from === 'points-detail' && brandName) {
              // 포인트 현황에서 왔으면 해당 브랜드의 갤러리로 이동
              router.replace('/brand-gallery');
            } else {
              router.back();
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>브랜드 평가</Text>
        <View style={styles.headerRight}>
          {!!photoId && (
            <TouchableOpacity onPress={() => setShowDeleteConfirm(true)}>
              <Ionicons name="trash" size={20} color="#E53935" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 제품 정보 */}
        <View style={styles.productInfo}>
          <View style={styles.productHeader}>
            <Text style={styles.productName}>{name}</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
          </View>
          <Text style={styles.productDescription}>이 제품에 대한 솔직한 평가를 남겨주세요</Text>
        </View>

        {/* 평가 섹션들 */}
        <View style={styles.reviewSections}>
          {/* 브랜드 만족도 */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>브랜드 만족도</Text>
            <Text style={styles.sectionSubtitle}>전반적으로 얼마나 만족하시나요?</Text>
            {renderStars(satisfaction, setSatisfaction)}
            <Text style={styles.ratingText}>
              {satisfaction === 0 ? '평가해주세요' : 
               satisfaction === 1 ? '매우 불만족' :
               satisfaction === 2 ? '불만족' :
               satisfaction === 3 ? '보통' :
               satisfaction === 4 ? '만족' : '매우 만족'}
            </Text>
          </View>

          {/* 재구매 의사 */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>재구매 의사</Text>
            <Text style={styles.sectionSubtitle}>다시 구매하고 싶으신가요?</Text>
            {renderStars(repurchase, setRepurchase)}
            <Text style={styles.ratingText}>
              {repurchase === 0 ? '평가해주세요' : 
               repurchase === 1 ? '절대 안함' :
               repurchase === 2 ? '안함' :
               repurchase === 3 ? '고민중' :
               repurchase === 4 ? '할 것 같음' : '무조건 재구매'}
            </Text>
          </View>

          {/* 리뷰 */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>종합 리뷰</Text>
            <Text style={styles.sectionSubtitle}>전체적인 평가는 어떠신가요?</Text>
            {renderStars(review, setReview)}
            <Text style={styles.ratingText}>
              {review === 0 ? '평가해주세요' : 
               review === 1 ? '★ 최악' :
               review === 2 ? '★★ 별로' :
               review === 3 ? '★★★ 보통' :
               review === 4 ? '★★★★ 좋음' : '★★★★★ 최고'}
            </Text>
          </View>

          {/* 구매일자 */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>구매일자</Text>
            <Text style={styles.sectionSubtitle}>언제 구매하셨나요?</Text>
            <TouchableOpacity 
              style={styles.dateButton}
              onPress={() => setShowDatePicker(!showDatePicker)}
            >
              <Ionicons name="calendar" size={20} color="#4A90E2" />
              <Text style={[styles.dateText, !purchaseDate && styles.placeholderText]}>
                {purchaseDate || '날짜를 선택해주세요'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#999" />
            </TouchableOpacity>
            
            {showDatePicker && (
              <View style={styles.datePicker}>
                <ScrollView style={styles.dateList} nestedScrollEnabled>
                  {generateDates().map((date) => (
                    <TouchableOpacity
                      key={date}
                      style={[styles.dateItem, purchaseDate === date && styles.selectedDateItem]}
                      onPress={() => {
                        setPurchaseDate(date);
                        setShowDatePicker(false);
                      }}
                    >
                      <Text style={[styles.dateItemText, purchaseDate === date && styles.selectedDateText]}>
                        {date}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          {/* 구매금액 */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>구매금액</Text>
            <Text style={styles.sectionSubtitle}>얼마에 구매하셨나요?</Text>
            <View style={styles.priceInputContainer}>
              <TextInput
                style={styles.priceInput}
                placeholder="금액을 입력해주세요"
                value={purchaseAmount}
                onChangeText={setPurchaseAmount}
                keyboardType="numeric"
              />
              <Text style={styles.currencyText}>원</Text>
            </View>
          </View>
        </View>

        {/* 완료 버튼 */}
        <View style={styles.completeSection}>
          {isAlreadyCompleted ? (
            <View style={[styles.completeButton, styles.completedButton]}>
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              <Text style={styles.completedButtonText}>
                평가 완료됨 ✓
              </Text>
            </View>
          ) : (
            <TouchableOpacity 
              style={[styles.completeButton, isCompleted && styles.completeButtonActive]}
              onPress={handleComplete}
              disabled={!isCompleted}
            >
              <Ionicons name="gift" size={24} color="#FFFFFF" />
              <Text style={styles.completeButtonText}>
                평가 완료하고 100P 받기
              </Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={styles.adButton} onPress={handleViewAd}>
            <Ionicons name="play-circle" size={20} color="#FF6B00" />
            <Text style={styles.adButtonText}>Brand 관련 상품 광고 보러가기 (50P 추가적립)</Text>
          </TouchableOpacity>
        </View>

        {/* 친구에게 공유하기 */}
        <View style={styles.shareSection}>
          <Text style={styles.shareTitle}>친구에게 공유하기</Text>
          <View style={styles.shareButtons}>
            <TouchableOpacity style={[styles.shareButton, styles.kakaoButton]} onPress={shareToKakao}>
              <Text style={styles.shareButtonText}>💬 카카오톡</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.shareButton, styles.facebookButton]} onPress={shareToFacebook}>
              <Text style={styles.shareButtonText}>📘 페이스북</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.shareButton, styles.urlButton]} onPress={shareUrl}>
              <Text style={styles.shareButtonText}>🔗 URL 공유</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* 삭제 확인 모달 */}
      {showDeleteConfirm && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>정말 삭제하시겠어요?</Text>
            <Text style={styles.modalSubtitle}>이 사진과 기록이 영구 삭제됩니다.</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setShowDeleteConfirm(false)}>
                <Text style={styles.modalCancelText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDelete}
                onPress={async () => {
                  try {
                    const idNum = Number(photoId);
                    if (!isNaN(idNum)) {
                      const row = await CapturesRepo.getById(idNum);
                      const uri = row?.uri;
                      
                      // DB에서 제거
                      await CapturesRepo.remove(idNum);
                      
                      // 파일도 삭제
                      if (uri) {
                        await deletePermanent(uri);
                      }
                      
                      setDeletedPayload({ id: idNum, uri: uri || '' });
                      console.log('✅ 사진 삭제 완료:', { id: idNum, uri });
                    }
                    setShowDeleteConfirm(false);
                    
                    // 삭제 완료 후 즉시 갤러리로 돌아가기
                    Alert.alert('삭제 완료', '사진이 삭제되었습니다.', [
                      { text: '확인', onPress: () => router.replace('/brand-gallery') }
                    ]);
                  } catch (e) {
                    console.error('❌ 삭제 실패:', e);
                    Alert.alert('오류', '사진 삭제에 실패했습니다.');
                    setShowDeleteConfirm(false);
                  }
                }}
              >
                <Ionicons name="trash" size={16} color="#fff" />
                <Text style={styles.modalDeleteText}>삭제</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerRight: {
    width: 40,
    alignItems: 'flex-end',
  },
  scrollView: {
    flex: 1,
  },
  productInfo: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '600',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  reviewSections: {
    padding: 20,
  },
  reviewSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
  },
  starButton: {
    marginHorizontal: 4,
  },
  ratingText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#4A90E2',
    fontWeight: '600',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
  },
  dateText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#999',
  },
  datePicker: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    maxHeight: 200,
  },
  dateList: {
    maxHeight: 180,
  },
  dateItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  selectedDateItem: {
    backgroundColor: '#E3F2FD',
  },
  dateItemText: {
    fontSize: 16,
    color: '#333',
  },
  selectedDateText: {
    color: '#1976D2',
    fontWeight: '600',
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
  },
  priceInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: '#333',
  },
  currencyText: {
    paddingRight: 16,
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  shareSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  shareTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shareButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
  },
  facebookButton: {
    backgroundColor: '#1877F2',
  },
  urlButton: {
    backgroundColor: '#42A5F5',
  },
  shareButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  completeSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  completeButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#CCC',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  completeButtonActive: {
    backgroundColor: '#4CAF50',
  },
  completeButtonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  completedButton: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  completedButtonText: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  bonusText: {
    fontSize: 14,
    color: '#FF6B00',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 8,
  },
  adButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF6B00',
    gap: 8,
  },
  adButtonText: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
  },
  snackbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: '#323232',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  snackbarText: {
    color: '#fff',
    fontSize: 14,
  },
  snackbarAction: {
    color: '#4FC3F7',
    fontWeight: '700',
    fontSize: 14,
  },
  modalOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  modalCancel: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  modalCancelText: {
    color: '#333',
    fontWeight: '600',
  },
  modalDelete: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#E53935',
  },
  modalDeleteText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
