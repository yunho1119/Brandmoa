import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import BottomNavigation from './components/BottomNavigation';

const { width } = Dimensions.get('window');

export default function NikeReviewScreen() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const reviewData = {
    brand: '나이키',
    model: 'Air Max 270',
    price: '119,000원',
    originalPrice: '159,000원',
    images: [
      '👟', // 실제로는 나이키 신발 이미지들
      '🏃',
      '⚡',
      '💨'
    ],
    reviews: [
      {
        id: 1,
        user: 'nike_enthusiast',
        content: '나이키 에어맥스 270 정말 편해요! 쿠셔닝이 장난아니고 디자인도 깔끔해서 어떤 옷이랑 매치해도 잘 어울려요. 가격 대비 만족도 최고입니다 👍',
        likes: 892,
        comments: 45,
        time: '1시간 전'
      },
      {
        id: 2,
        user: 'sneaker_lover_kr',
        content: 'AI 분석 결과 이 신발이 제 스타일에 완벽하게 맞다고 나왔는데 실제로 신어보니 정말 그렇네요! 발볼이 넓은 편인데도 편하고 통기성도 좋아요 ✨',
        likes: 456,
        comments: 23,
        time: '3시간 전'
      }
    ],
    hashtags: ['#나이키', '#에어맥스270', '#AI추천', '#스니커즈', '#신발리뷰'],
    aiAnalysis: {
      styleMatch: 95,
      comfortLevel: 88,
      priceValue: 82,
      trendScore: 91
    }
  };

  const handleImageSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right' && currentImageIndex < reviewData.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else if (direction === 'left' && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const handleExternalLinks = () => {
    // 두 개의 링크를 순차적으로 열기
    Linking.openURL('https://g.co/gemini/share/95a7caf378e9');
    setTimeout(() => {
      Linking.openURL('https://alltimeprice.com/product/?pid=7350566160-87585340047');
    }, 1000);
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
        <Text style={styles.headerTitle}>{reviewData.brand} AI 추천</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* AI 분석 배지 */}
        <View style={styles.aiBadgeContainer}>
          <View style={styles.aiBadge}>
            <Ionicons name="sparkles" size={16} color="#FF5722" />
            <Text style={styles.aiBadgeText}>AI 추천 제품</Text>
          </View>
        </View>

        {/* 상품 정보 */}
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{reviewData.brand} {reviewData.model}</Text>
          <Text style={styles.productModel}>이런 신발은 어때요?</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>{reviewData.price}</Text>
            <Text style={styles.originalPrice}>{reviewData.originalPrice}</Text>
          </View>
        </View>

        {/* AI 분석 점수 */}
        <View style={styles.aiAnalysisSection}>
          <Text style={styles.analysisTitle}>AI 분석 결과</Text>
          <View style={styles.analysisGrid}>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>스타일 매치</Text>
              <View style={styles.scoreContainer}>
                <Text style={styles.scoreText}>{reviewData.aiAnalysis.styleMatch}%</Text>
                <View style={styles.scoreBar}>
                  <View style={[styles.scoreFill, { width: `${reviewData.aiAnalysis.styleMatch}%` }]} />
                </View>
              </View>
            </View>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>편안함</Text>
              <View style={styles.scoreContainer}>
                <Text style={styles.scoreText}>{reviewData.aiAnalysis.comfortLevel}%</Text>
                <View style={styles.scoreBar}>
                  <View style={[styles.scoreFill, { width: `${reviewData.aiAnalysis.comfortLevel}%` }]} />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 이미지 갤러리 */}
        <View style={styles.imageGallery}>
          <View style={styles.imageContainer}>
            <TouchableOpacity 
              style={styles.imageWrapper}
              onPress={() => handleImageSwipe('right')}
            >
              <View style={styles.shoesImage}>
                <Text style={styles.shoesEmoji}>{reviewData.images[currentImageIndex]}</Text>
                <View style={styles.nikeLogo}>
                  <Text style={styles.nikeLogoEmoji}>✓</Text>
                  <Text style={styles.nikeLogoText}>NIKE</Text>
                </View>
              </View>
            </TouchableOpacity>
            
            <View style={styles.imageCounter}>
              <Text style={styles.counterText}>{currentImageIndex + 1}/{reviewData.images.length}</Text>
            </View>
          </View>

          {/* 이미지 인디케이터 */}
          <View style={styles.imageIndicator}>
            {reviewData.images.map((_, index) => (
              <View 
                key={index} 
                style={[
                  styles.indicatorDot,
                  index === currentImageIndex && styles.indicatorDotActive
                ]} 
              />
            ))}
          </View>
        </View>

        {/* 리뷰 섹션 */}
        <View style={styles.reviewSection}>
          <Text style={styles.reviewTitle}>AI 분석 기반 사용자 리뷰</Text>
          
          {reviewData.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.userInfo}>
                  <View style={styles.userAvatar}>
                    <Text style={styles.avatarText}>{review.user[0].toUpperCase()}</Text>
                  </View>
                  <View>
                    <Text style={styles.username}>{review.user}</Text>
                    <Text style={styles.reviewTime}>{review.time}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followText}>팔로우</Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.reviewContent}>{review.content}</Text>
              
              <View style={styles.reviewActions}>
                <TouchableOpacity style={styles.reviewAction}>
                  <Ionicons name="heart-outline" size={16} color="#666" />
                  <Text style={styles.actionText}>{review.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.reviewAction}>
                  <Ionicons name="chatbubble-outline" size={16} color="#666" />
                  <Text style={styles.actionText}>{review.comments}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* AI 추천 근거 섹션 */}
        <View style={styles.externalSection}>
          <Text style={styles.externalTitle}>AI 추천 근거</Text>
          <View style={styles.reasonContainer}>
            <View style={styles.reasonItem}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.reasonText}>당신의 활동적인 라이프스타일과 매치</Text>
            </View>
            <View style={styles.reasonItem}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.reasonText}>편안함과 스타일을 모두 추구하는 성향</Text>
            </View>
            <View style={styles.reasonItem}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.reasonText}>합리적인 가격대 선호</Text>
            </View>
          </View>
        </View>

        {/* 해시태그 */}
        <View style={styles.hashtagSection}>
          <Text style={styles.hashtagTitle}>관련 태그</Text>
          <View style={styles.hashtagContainer}>
            {reviewData.hashtags.map((tag, index) => (
              <TouchableOpacity key={index} style={styles.hashtagBadge}>
                <Text style={styles.hashtagText}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 구매/관심 버튼 */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.wishlistButton}>
            <Ionicons name="heart-outline" size={20} color="#FF5722" />
            <Text style={styles.wishlistText}>관심상품</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.purchaseButton}>
            <Text style={styles.purchaseText}>구매하기</Text>
          </TouchableOpacity>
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
  shareButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  aiBadgeContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  aiBadgeText: {
    fontSize: 12,
    color: '#FF5722',
    fontWeight: '600',
    marginLeft: 4,
  },
  productInfo: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  productModel: {
    fontSize: 14,
    color: '#FF5722',
    marginBottom: 12,
    fontWeight: '600',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF5722',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  aiAnalysisSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFF5F5',
  },
  analysisTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  analysisGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  analysisItem: {
    flex: 1,
    marginHorizontal: 8,
  },
  analysisLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF5722',
    marginBottom: 8,
  },
  scoreBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },
  scoreFill: {
    height: '100%',
    backgroundColor: '#FF5722',
    borderRadius: 3,
  },
  imageGallery: {
    paddingVertical: 20,
  },
  imageContainer: {
    position: 'relative',
  },
  imageWrapper: {
    width: width,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F5',
  },
  shoesImage: {
    width: 200,
    height: 200,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    position: 'relative',
  },
  shoesEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  nikeLogo: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    alignItems: 'center',
  },
  nikeLogoEmoji: {
    fontSize: 16,
    color: '#FF5722',
    fontWeight: 'bold',
  },
  nikeLogoText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FF5722',
    letterSpacing: 1,
  },
  imageCounter: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  counterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  imageIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 15,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  indicatorDotActive: {
    backgroundColor: '#FF5722',
  },
  reviewSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  reviewCard: {
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF5722',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  followButton: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  followText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  reviewContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  externalSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  externalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  reasonContainer: {
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    padding: 16,
  },
  reasonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reasonText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  hashtagSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  hashtagTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  hashtagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  hashtagBadge: {
    backgroundColor: '#FFE0E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  hashtagText: {
    fontSize: 12,
    color: '#FF5722',
    fontWeight: '500',
  },
  actionSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  wishlistButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#FF5722',
  },
  wishlistText: {
    color: '#FF5722',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  purchaseButton: {
    flex: 2,
    backgroundColor: '#FF5722',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 100,
  },
});
