import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import BottomNavigation from './components/BottomNavigation';

const { width } = Dimensions.get('window');

export default function NewBalanceReviewScreen() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const reviewData = {
    brand: '뉴발란스',
    model: 'ML610S',
    price: '159,000원 (크림)',
    originalPrice: '200만원대',
    images: [
      '🏃‍♂️', // 실제로는 신발 이미지들
      '👟',
      '🥿',
      '👞'
    ],
    reviews: [
      {
        id: 1,
        user: 'fashion_curator_seoul',
        content: '제니가 착용해서 유명해진 ML610S 모델의 클래브 버전이다. 이게 심발한 핫을꺄 뭐지? 상온데 신으면 이밤다. 슬립온 형태에 신축성이 좋아서 신고 벗기 편하고 무엇보다 착화감이 정말 좋아서 발이 굉장히 편하다.',
        likes: 270,
        comments: 15,
        time: '2시간 전'
      },
      {
        id: 2,
        user: 'myordinary_kr',
        content: '발렌시아가 뉴발란스 커스텀 신발! 진짜 예쁘고 편해요. 가격은 좀 비싸지만 디자인이 너무 마음에 들어서 만족합니다 ㅎㅎ',
        likes: 1234,
        comments: 87,
        time: '5시간 전'
      }
    ],
    hashtags: ['#발렌시아가', '#뉴발란스', '#커스텀', '#ML610S', '#신발리뷰']
  };

  const handleImageSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right' && currentImageIndex < reviewData.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else if (direction === 'left' && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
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
        <Text style={styles.headerTitle}>{reviewData.brand} 리뷰</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 상품 정보 */}
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{reviewData.brand} x 도쿄 디자인 스튜디오</Text>
          <Text style={styles.productModel}>{reviewData.model} 아우터스페이스 다크 머쉬롬</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>{reviewData.price}</Text>
            <Text style={styles.originalPrice}>({reviewData.originalPrice})</Text>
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
              </View>
            </TouchableOpacity>
            
            <View style={styles.imageCounter}>
              <Text style={styles.counterText}>{currentImageIndex + 1}/{reviewData.images.length}</Text>
            </View>

            <View style={styles.imageActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="heart-outline" size={24} color="#333" />
                <Text style={styles.actionCount}>1,234</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="chatbubble-outline" size={24} color="#333" />
                <Text style={styles.actionCount}>87</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="paper-plane-outline" size={24} color="#333" />
              </TouchableOpacity>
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
          <Text style={styles.reviewTitle}>사용자 리뷰</Text>
          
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
            <Ionicons name="heart-outline" size={20} color="#4A90E2" />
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
    color: '#666',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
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
    backgroundColor: '#F8F9FA',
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
  },
  shoesEmoji: {
    fontSize: 80,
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
  imageActions: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginVertical: 8,
  },
  actionCount: {
    fontSize: 12,
    color: '#333',
    marginTop: 4,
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
    backgroundColor: '#4A90E2',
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
    backgroundColor: '#F8F9FA',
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
    backgroundColor: '#4A90E2',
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
    backgroundColor: '#4A90E2',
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
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  hashtagText: {
    fontSize: 12,
    color: '#4A90E2',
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
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#4A90E2',
  },
  wishlistText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  purchaseButton: {
    flex: 2,
    backgroundColor: '#4A90E2',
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
