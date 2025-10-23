import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import BottomNavigation from './components/BottomNavigation';

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  originalPrice: string;
  discountPrice: string;
  discountRate: string;
  logo: string;
  logoColor: string;
  bgColor: string;
  isHot?: boolean;
}

export default function TrendingProductsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<'franchise' | 'fashion' | 'electronics' | 'sports'>('franchise');

  const categories = [
    { key: 'franchise', label: '프랜차이즈 음식', icon: 'restaurant' },
    { key: 'fashion', label: '패션제품', icon: 'shirt' },
    { key: 'electronics', label: '가전제품', icon: 'phone-portrait' },
    { key: 'sports', label: '운동용품', icon: 'fitness' }
  ];

  const productData = {
    franchise: [
      {
        id: 1,
        name: '빅맥 세트',
        brand: '맥도날드',
        category: '햄버거',
        originalPrice: '8,900원',
        discountPrice: '6,900원',
        discountRate: '22%',
        logo: 'fast-food',
        logoColor: '#FFFFFF',
        bgColor: '#FFC72C',
        isHot: true
      },
      {
        id: 2,
        name: '와퍼 세트',
        brand: '버거킹',
        category: '햄버거',
        originalPrice: '9,200원',
        discountPrice: '7,400원',
        discountRate: '20%',
        logo: 'fast-food',
        logoColor: '#FFFFFF',
        bgColor: '#EC1C24'
      },
      {
        id: 3,
        name: '페퍼로니 피자',
        brand: '도미노피자',
        category: '피자',
        originalPrice: '22,000원',
        discountPrice: '16,500원',
        discountRate: '25%',
        logo: 'pizza',
        logoColor: '#FFFFFF',
        bgColor: '#E31837'
      },
      {
        id: 4,
        name: '치킨버거 콤보',
        brand: 'KFC',
        category: '치킨',
        originalPrice: '7,800원',
        discountPrice: '5,900원',
        discountRate: '24%',
        logo: 'fast-food',
        logoColor: '#FFFFFF',
        bgColor: '#E4002B',
        isHot: true
      },
      {
        id: 5,
        name: '아메리카노',
        brand: '스타벅스',
        category: '커피',
        originalPrice: '4,500원',
        discountPrice: '3,600원',
        discountRate: '20%',
        logo: 'cafe',
        logoColor: '#FFFFFF',
        bgColor: '#00704A'
      },
      {
        id: 6,
        name: '치킨 세트',
        brand: '교촌치킨',
        category: '치킨',
        originalPrice: '18,000원',
        discountPrice: '14,400원',
        discountRate: '20%',
        logo: 'restaurant',
        logoColor: '#FFFFFF',
        bgColor: '#D2691E',
        isHot: true
      }
    ],
    fashion: [
      {
        id: 7,
        name: '에어포스1 로우',
        brand: '나이키',
        category: '스니커즈',
        originalPrice: '139,000원',
        discountPrice: '99,000원',
        discountRate: '29%',
        logo: 'footsteps',
        logoColor: '#FFFFFF',
        bgColor: '#000000'
      },
      {
        id: 8,
        name: '스탠스미스',
        brand: '아디다스',
        category: '스니커즈',
        originalPrice: '120,000원',
        discountPrice: '85,000원',
        discountRate: '29%',
        logo: 'footsteps',
        logoColor: '#FFFFFF',
        bgColor: '#000000',
        isHot: true
      },
      {
        id: 9,
        name: '오버사이즈 후드',
        brand: '유니클로',
        category: '상의',
        originalPrice: '39,900원',
        discountPrice: '29,900원',
        discountRate: '25%',
        logo: 'shirt',
        logoColor: '#FFFFFF',
        bgColor: '#FF0000'
      },
      {
        id: 10,
        name: '크롭 니트',
        brand: '자라',
        category: '상의',
        originalPrice: '45,900원',
        discountPrice: '32,900원',
        discountRate: '28%',
        logo: 'shirt',
        logoColor: '#000000',
        bgColor: '#F5F5F5',
        isHot: true
      },
      {
        id: 11,
        name: '데님 재킷',
        brand: 'H&M',
        category: '아우터',
        originalPrice: '59,000원',
        discountPrice: '41,300원',
        discountRate: '30%',
        logo: 'shirt',
        logoColor: '#FFFFFF',
        bgColor: '#1976D2'
      },
      {
        id: 12,
        name: '체크 셔츠',
        brand: '무신사',
        category: '상의',
        originalPrice: '35,000원',
        discountPrice: '24,500원',
        discountRate: '30%',
        logo: 'shirt',
        logoColor: '#000000',
        bgColor: '#E8E8E8',
        isHot: true
      }
    ],
    electronics: [
      {
        id: 13,
        name: 'iPhone 15',
        brand: '애플',
        category: '스마트폰',
        originalPrice: '1,250,000원',
        discountPrice: '1,150,000원',
        discountRate: '8%',
        logo: 'phone-portrait',
        logoColor: '#000000',
        bgColor: '#F5F5F5'
      },
      {
        id: 14,
        name: 'Galaxy S24',
        brand: '삼성',
        category: '스마트폰',
        originalPrice: '1,155,000원',
        discountPrice: '999,000원',
        discountRate: '14%',
        logo: 'phone-portrait',
        logoColor: '#FFFFFF',
        bgColor: '#1428A0',
        isHot: true
      },
      {
        id: 15,
        name: '에어팟 프로',
        brand: '애플',
        category: '이어폰',
        originalPrice: '359,000원',
        discountPrice: '289,000원',
        discountRate: '19%',
        logo: 'headset',
        logoColor: '#000000',
        bgColor: '#F5F5F5'
      },
      {
        id: 16,
        name: 'MacBook Air M3',
        brand: '애플',
        category: '노트북',
        originalPrice: '1,590,000원',
        discountPrice: '1,390,000원',
        discountRate: '13%',
        logo: 'laptop',
        logoColor: '#000000',
        bgColor: '#F5F5F5',
        isHot: true
      },
      {
        id: 17,
        name: 'iPad Pro',
        brand: '애플',
        category: '태블릿',
        originalPrice: '1,499,000원',
        discountPrice: '1,299,000원',
        discountRate: '13%',
        logo: 'tablet-portrait',
        logoColor: '#000000',
        bgColor: '#F5F5F5'
      },
      {
        id: 18,
        name: 'Galaxy Buds Pro',
        brand: '삼성',
        category: '이어폰',
        originalPrice: '259,000원',
        discountPrice: '179,000원',
        discountRate: '31%',
        logo: 'headset',
        logoColor: '#FFFFFF',
        bgColor: '#1428A0',
        isHot: true
      }
    ],
    sports: [
      {
        id: 19,
        name: '요가매트',
        brand: '라이프핏',
        category: '요가용품',
        originalPrice: '59,000원',
        discountPrice: '35,400원',
        discountRate: '40%',
        logo: 'fitness',
        logoColor: '#FFFFFF',
        bgColor: '#9C27B0'
      },
      {
        id: 20,
        name: '덤벨 세트',
        brand: '아이로니',
        category: '헬스기구',
        originalPrice: '129,000원',
        discountPrice: '89,000원',
        discountRate: '31%',
        logo: 'barbell',
        logoColor: '#FFFFFF',
        bgColor: '#424242',
        isHot: true
      },
      {
        id: 21,
        name: '러닝화',
        brand: '아식스',
        category: '운동화',
        originalPrice: '159,000원',
        discountPrice: '119,000원',
        discountRate: '25%',
        logo: 'footsteps',
        logoColor: '#FFFFFF',
        bgColor: '#1976D2'
      },
      {
        id: 22,
        name: '프로틴 파우더',
        brand: '옵티멈',
        category: '보충제',
        originalPrice: '89,000원',
        discountPrice: '62,300원',
        discountRate: '30%',
        logo: 'nutrition',
        logoColor: '#FFFFFF',
        bgColor: '#FF5722',
        isHot: true
      },
      {
        id: 23,
        name: '운동복 세트',
        brand: '언더아머',
        category: '운동복',
        originalPrice: '79,000원',
        discountPrice: '55,300원',
        discountRate: '30%',
        logo: 'shirt',
        logoColor: '#FFFFFF',
        bgColor: '#000000'
      },
      {
        id: 24,
        name: '스마트워치',
        brand: '갤럭시 워치',
        category: '스포츠워치',
        originalPrice: '329,000원',
        discountPrice: '269,000원',
        discountRate: '18%',
        logo: 'watch',
        logoColor: '#FFFFFF',
        bgColor: '#1428A0',
        isHot: true
      }
    ]
  };

  const currentProducts = productData[selectedCategory] || [];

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
        <Text style={styles.headerTitle}>최근 인기 트렌드</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 트렌드 헤더 */}
        <View style={styles.trendHeader}>
          <View style={styles.trendBadge}>
            <Ionicons name="trending-up" size={16} color="#FF6B00" />
            <Text style={styles.trendBadgeText}>HOT TREND</Text>
          </View>
          <Text style={styles.trendTitle}>🔥 지금 가장 핫한 상품들</Text>
          <Text style={styles.trendSubtitle}>AI가 분석한 실시간 인기 상품과 특가 정보</Text>
        </View>

        {/* 카테고리 탭 */}
        <View style={styles.categoryTabs}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.key}
                style={[
                  styles.categoryTab,
                  selectedCategory === category.key && styles.activeTab
                ]}
                onPress={() => setSelectedCategory(category.key as any)}
              >
                <Ionicons 
                  name={category.icon as any} 
                  size={18} 
                  color={selectedCategory === category.key ? '#FFFFFF' : '#666'} 
                />
                <Text style={[
                  styles.categoryTabText,
                  selectedCategory === category.key && styles.activeTabText
                ]}>
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 상품 리스트 */}
        <View style={styles.productsGrid}>
          {currentProducts.map((product) => (
            <TouchableOpacity key={product.id} style={styles.productCard}>
              {/* HOT 배지 */}
              {product.isHot && (
                <View style={styles.hotBadge}>
                  <Text style={styles.hotBadgeText}>HOT</Text>
                </View>
              )}
              
              {/* 할인율 배지 */}
              <View style={styles.discountBadge}>
                <Text style={styles.discountBadgeText}>{product.discountRate} OFF</Text>
              </View>

              {/* 브랜드 로고 */}
              <View style={[styles.productLogo, { backgroundColor: product.bgColor }]}>
                <Ionicons name={product.logo as any} size={32} color={product.logoColor} />
              </View>

              {/* 상품 정보 */}
              <View style={styles.productInfo}>
                <Text style={styles.brandName}>{product.brand}</Text>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.categoryName}>{product.category}</Text>
                
                {/* 가격 정보 */}
                <View style={styles.priceInfo}>
                  <Text style={styles.originalPrice}>{product.originalPrice}</Text>
                  <Text style={styles.discountPrice}>{product.discountPrice}</Text>
                </View>
                
                {/* 트렌드 정보 */}
                <View style={styles.trendInfo}>
                  <Ionicons name="trending-up" size={12} color="#FF6B00" />
                  <Text style={styles.trendInfoText}>실시간 인기 상승</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* 추가 정보 */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color="#4A90E2" />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>트렌드 기준</Text>
              <Text style={styles.infoText}>
                • 최근 7일간 구매량 급증 상품{'\n'}
                • AI 분석 기반 인기도 예측{'\n'}
                • 실시간 할인 정보 반영{'\n'}
                • 연령대별 선호도 분석
              </Text>
            </View>
          </View>
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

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
  trendHeader: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  trendBadgeText: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  trendTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  trendSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  categoryTabs: {
    paddingVertical: 20,
    paddingLeft: 20,
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
  },
  activeTab: {
    backgroundColor: '#4A90E2',
  },
  categoryTabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    position: 'relative',
  },
  hotBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF4444',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  hotBadgeText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF6B00',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  discountBadgeText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  productLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  productInfo: {
    alignItems: 'center',
  },
  brandName: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  categoryName: {
    fontSize: 11,
    color: '#999',
    marginBottom: 8,
  },
  priceInfo: {
    alignItems: 'center',
    marginBottom: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  discountPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  trendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendInfoText: {
    fontSize: 10,
    color: '#FF6B00',
    marginLeft: 4,
    fontWeight: '500',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 100,
  },
});
