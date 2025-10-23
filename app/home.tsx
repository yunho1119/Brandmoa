import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';
import PushNotification from './components/PushNotification';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const { currentPoints } = usePoints();
  const [showPushNotification, setShowPushNotification] = useState(true);

  const brands = [
    { name: '나이키', emoji: '👟' },
    { name: '스타벅스', emoji: '☕' },
    { name: '애플', emoji: '📱' },
    { name: '샤넬', emoji: '💄' },
    { name: '구찌', emoji: '👜' },
  ];

  // 사용자가 액션하지 않으면 애니메이션을 멈춤
  // useEffect(() => {
  //   const animation = Animated.loop(
  //     Animated.sequence([
  //       Animated.timing(scrollX, {
  //         toValue: -width,
  //         duration: 3000,
  //         useNativeDriver: true,
  //       }),
  //       Animated.timing(scrollX, {
  //         toValue: 0,
  //         duration: 0,
  //         useNativeDriver: true,
  //       }),
  //     ])
  //   );
  //   animation.start();
  //   return () => animation.stop();
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* 푸시 알림 */}
      {showPushNotification && (
        <PushNotification onClose={() => setShowPushNotification(false)} />
      )}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>홈</Text>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => router.push('/settings')}
          >
            <Ionicons name="settings" size={24} color="#4A90E2" />
          </TouchableOpacity>
        </View>

        {/* 현재 적립금 섹션 */}
        <TouchableOpacity 
          style={styles.pointsSection}
          onPress={() => router.push('/points-detail')}
        >
          <View style={styles.pointsHeader}>
            <Text style={styles.pointsTitle}>현재 적립금</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </View>
          <View style={styles.pointsRow}>
            <View style={styles.pointItem}>
              <View style={styles.coinIcon}>
                <Text style={styles.coinText}>₩</Text>
              </View>
                             <Text style={styles.pointValue}>{currentPoints.toLocaleString()}</Text>
            </View>
          </View>
          <View style={styles.pointsRow}>
            <View style={styles.pointItem}>
              <Ionicons name="information-circle-outline" size={16} color="#999" />
              <Text style={styles.pointSubtext}>소멸예정 포인트</Text>
            </View>
            <Text style={styles.pointSubvalue}>0</Text>
          </View>
        </TouchableOpacity>

        {/* 미션 섹션 */}
        <View style={styles.missionSection}>
          <TouchableOpacity 
            style={styles.missionItem}
            onPress={() => router.push('/my-brand')}
          >
            <View style={styles.missionIcon}>
              <Text style={styles.missionIconText}>B</Text>
            </View>
            <Text style={styles.missionText}>나의 브랜드</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.missionItem}
            onPress={() => router.push('/weekly-mission')}
          >
            <View style={styles.missionIcon2}>
              <Ionicons name="diamond" size={16} color="#4A90E2" />
            </View>
            <Text style={styles.missionText}>주간미션</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.missionItem}
            onPress={() => router.push('/camera' as any)}
          >
            <View style={styles.missionIcon3}>
              <Ionicons name="camera" size={16} color="#FF6B6B" />
            </View>
            <Text style={styles.missionText}>제품 촬영</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.missionItem}
            onPress={() => router.push('/daily-mission')}
          >
            <View style={styles.missionIcon4}>
              <Ionicons name="calendar" size={16} color="#FF9500" />
            </View>
            <Text style={styles.missionText}>일일미션</Text>
          </TouchableOpacity>
        </View>

        {/* 24시간 브랜드 미션 배너 */}
        <TouchableOpacity 
          style={styles.twentyFourHourBanner}
          onPress={() => router.push('/twenty-four-hour-brands' as any)}
        >
          <View style={styles.twentyFourHourIconContainer}>
            <Ionicons name="time" size={24} color="#007AFF" />
          </View>
          <View style={styles.twentyFourHourContent}>
            <Text style={styles.twentyFourHourTitle}>24시간 브랜드 미션</Text>
            <Text style={styles.twentyFourHourSubtitle}>
              {(() => {
                const hour = new Date().getHours();
                if (hour >= 6 && hour < 12) return '🌅 모닝 브랜드 컬렉션 진행 가능';
                if (hour >= 12 && hour < 18) return '🍽️ 런치타임 브랜드 헌트 진행 가능';
                if (hour >= 18 && hour < 24) return '🌆 이브닝 라이프스타일 진행 가능';
                return '🌙 나이트 엔터테인먼트 진행 가능';
              })()}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        {/* AI 분석 결과 배너 */}
        <TouchableOpacity 
          style={styles.aiAnalysisBanner}
          onPress={() => router.push('/ai-analysis-result' as any)}
        >
          <View style={styles.aiLogoContainer}>
            <Ionicons name="analytics" size={24} color="#4A90E2" />
          </View>
          <Text style={styles.aiText}>나의 종합 분석 보기</Text>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        {/* 네이버페이 포인트 전환 배너 */}
        <TouchableOpacity 
          style={styles.npayBanner}
          onPress={() => router.push('/npay-conversion')}
        >
          <View style={styles.npayLogoContainer}>
            <Text style={styles.npayLogo}>Npay</Text>
          </View>
          <Text style={styles.npayText}>네이버페이 포인트 전환하기</Text>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        {/* 브랜드 타자게임 배너 */}
        <TouchableOpacity 
          style={styles.typingGameBanner}
          onPress={() => router.push('/brand-typing-game')}
        >
          <View style={styles.typingGameIconContainer}>
            <Ionicons name="game-controller" size={24} color="#FF6B00" />
          </View>
          <Text style={styles.typingGameText}>브랜드 타자게임!</Text>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        {/* 포인트 적립 섹션 */}
        <View style={styles.earnSection}>
          <Text style={styles.earnTitle}>Brand 찍자마자 포인트 적립!</Text>
          
          {/* 뉴발란스 배너 */}
          <TouchableOpacity 
            style={styles.newBalanceBanner}
            onPress={() => router.push('/newbalance-review')}
          >
            <View style={styles.newBalanceContent}>
              <Text style={styles.newBalanceTitle}>뉴발란스 신발 모양</Text>
              <Text style={styles.newBalanceSubtitle}>내가 신는 뉴발란스 사진과</Text>
              <Text style={styles.newBalanceSubtitle}>후기를 남겨주세요</Text>
              <View style={styles.newBalanceReward}>
                <Text style={styles.rewardPoints}>500P</Text>
              </View>
            </View>
            <View style={styles.newBalanceImage}>
              <Text style={styles.shoeEmoji}>👟</Text>
            </View>
          </TouchableOpacity>

          {/* 나이키 배너 */}
          <TouchableOpacity 
            style={styles.nikeBanner}
            onPress={() => router.push('/nike-review')}
          >
            <View style={styles.nikeContent}>
              <Text style={styles.nikeTitle}>이런 신발은 어때요?</Text>
              <Text style={styles.nikeSubtitle}>나이키 신발</Text>
              <Text style={styles.nikeSubtitle}>새로운 스타일 체험해보세요</Text>
              <View style={styles.nikeReward}>
                <Text style={styles.nikePoints}>750P</Text>
              </View>
            </View>
            <View style={styles.nikeImage}>
              <Text style={styles.nikeLogoEmoji}>✓</Text>
              <Text style={styles.nikeLogoText}>NIKE</Text>
            </View>
          </TouchableOpacity>

          {/* Brand 사진찍고 상품 받기 */}
          <TouchableOpacity style={styles.photoRewardBanner} onPress={() => router.push('/brand-photo-mission' as any)}>
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={24} color="#4A90E2" />
            </View>
            <View style={styles.photoRewardContent}>
              <Text style={styles.photoRewardTitle}>Brand 사진찍고 상품 받기!</Text>
              <Text style={styles.photoRewardDescription}>브랜드 제품 사진을 찍고 다양한 상품을 받아보세요</Text>
            </View>
            <View style={styles.photoRewardButton}>
              <Text style={styles.photoRewardText}>참여하기</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* 브랜드 섹션 */}
        <View style={styles.brandSection}>
          <Text style={styles.brandTitle}>여러분의 Brand 를 불러주세요 !</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.brandScrollView}
          >
            {brands.map((brand, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.brandBox}
                onPress={() => router.push('/brand-request')}
              >
                <Text style={styles.brandEmoji}>{brand.emoji}</Text>
                <Text style={styles.brandText}>{brand.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 여백 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 하단 네비게이션 */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#4A90E2" />
          <Text style={[styles.navText, styles.navTextActive]}>홈</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/my-brand')}
        >
          <Ionicons name="heart" size={24} color="#999" />
          <Text style={styles.navText}>MyBrand</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="storefront" size={24} color="#999" />
          <Text style={styles.navText}>스토어</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  settingsButton: {
    padding: 5,
  },
  pointsSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  pointsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  pointsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  pointsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  pointItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFC107',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  coinText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pointValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFC107',
  },
  pointSubtext: {
    fontSize: 14,
    color: '#999',
    marginLeft: 5,
  },
  pointSubvalue: {
    fontSize: 16,
    color: '#999',
  },
  missionSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    justifyContent: 'space-around',
  },
  missionItem: {
    alignItems: 'center',
    flex: 1,
  },
  missionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFC107',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  missionIcon2: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  missionIcon3: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFEBEE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  missionIcon4: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  missionIconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  missionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  npayBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
  },
  npayLogoContainer: {
    backgroundColor: '#03C75A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  npayLogo: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  npayText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  typingGameBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE4CC',
  },
  typingGameIconContainer: {
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#FFE4CC',
  },
  typingGameText: {
    flex: 1,
    fontSize: 16,
    color: '#FF6B00',
    fontWeight: '600',
  },
  earnSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  earnTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  newBalanceBanner: {
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  newBalanceContent: {
    flex: 1,
  },
  newBalanceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  newBalanceSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  newBalanceReward: {
    marginTop: 8,
  },
  rewardPoints: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  newBalanceImage: {
    marginLeft: 16,
  },
  shoeEmoji: {
    fontSize: 40,
  },
  nikeBanner: {
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  nikeContent: {
    flex: 1,
  },
  nikeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E91E63',
    marginBottom: 4,
  },
  nikeSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  nikeReward: {
    marginTop: 8,
  },
  nikePoints: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF5722',
  },
  nikeImage: {
    marginLeft: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nikeLogoEmoji: {
    fontSize: 28,
    color: '#FF5722',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  nikeLogoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF5722',
    letterSpacing: 2,
  },
  photoRewardBanner: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cameraIcon: {
    marginRight: 12,
  },
  photoRewardContent: {
    flex: 1,
  },
  photoRewardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  photoRewardDescription: {
    fontSize: 12,
    color: '#666',
  },
  photoRewardButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  photoRewardText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '500',
  },
  brandSection: {
    paddingVertical: 20,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  brandScrollView: {
    paddingHorizontal: 10,
  },
  brandBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  brandEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  brandText: {
    color: '#333',
    fontSize: 12,
    fontWeight: '600',
  },
  twentyFourHourBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  twentyFourHourIconContainer: {
    marginRight: 12,
  },
  twentyFourHourContent: {
    flex: 1,
  },
  twentyFourHourTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 2,
  },
  twentyFourHourSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  aiAnalysisBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FF',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  aiLogoContainer: {
    marginRight: 12,
  },
  aiText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
  bottomSpacing: {
    height: 20,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingVertical: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  navText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  navTextActive: {
    color: '#4A90E2',
    fontWeight: '600',
  },
});
