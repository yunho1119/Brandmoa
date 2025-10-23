import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function SettingsScreen() {
  const { currentPoints } = usePoints();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleLogout = () => {
    // 로그아웃 로직 구현
    console.log('로그아웃');
  };

  const handleDeleteAccount = () => {
    // 탈퇴 로직 구현
    console.log('탈퇴하기');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>설정</Text>
          <View style={styles.placeholder} />
        </View>

        {/* 설정 메뉴들 */}
        <View style={styles.settingsContainer}>
          
          {/* 1. 프로필 설정 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => toggleSection('profile')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="person-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>프로필 설정</Text>
              </View>
              <Ionicons 
                name={expandedSection === 'profile' ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
            
            {expandedSection === 'profile' && (
              <View style={styles.expandedContent}>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>이름 및 사진</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>닉네임</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>거주지역</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>성별</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>생년월일</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.subMenuItem}
                  onPress={handleLogout}
                >
                  <Text style={[styles.subMenuText, { color: '#FF6B6B' }]}>로그아웃</Text>
                  <Ionicons name="log-out-outline" size={16} color="#FF6B6B" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.subMenuItem}
                  onPress={handleDeleteAccount}
                >
                  <Text style={[styles.subMenuText, { color: '#FF3B30' }]}>탈퇴하기</Text>
                  <Ionicons name="trash-outline" size={16} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 2. 포인트 적립 내역 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => toggleSection('points')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="wallet-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>포인트 적립 내역</Text>
              </View>
              <Ionicons 
                name={expandedSection === 'points' ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
            
            {expandedSection === 'points' && (
              <View style={styles.expandedContent}>
                <View style={styles.pointsHeader}>
                  <Text style={styles.pointsTitle}>보유 포인트</Text>
                  <Text style={styles.pointsAmount}>{currentPoints.toLocaleString()}P</Text>
                </View>
                
                <View style={styles.pointsNotice}>
                  <Ionicons name="warning-outline" size={16} color="#FF9500" />
                  <Text style={styles.noticeText}>
                    받은 포인트를 1년 이내에 사용하지 않을 경우 자동 소멸됩니다.
                  </Text>
                </View>

                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>소비 포인트</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>8월 소멸된 포인트</Text>
                  <View style={styles.expiredPoints}>
                    <Text style={styles.expiredPointsText}>-1,250P</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>9월 소멸 예정</Text>
                  <View style={styles.expiringPoints}>
                    <Text style={styles.expiringPointsText}>-800P</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>내 쿠폰함</Text>
                  <View style={styles.couponBadge}>
                    <Text style={styles.couponBadgeText}>3</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 3. Brand 프로필 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => router.push('/brand-profile-setup')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="person-circle-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>Brand 프로필</Text>
                <View style={styles.rewardBadge}>
                  <Text style={styles.rewardBadgeText}>100P</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {/* 4. Brand 광고주 설정 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => router.push('/brand-advertiser-setup')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="megaphone-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>Brand 광고주 설정</Text>
                <View style={styles.rewardBadge}>
                  <Text style={styles.rewardBadgeText}>200P</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {/* 5. 알림 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => toggleSection('notifications')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="notifications-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>알림</Text>
              </View>
              <Ionicons 
                name={expandedSection === 'notifications' ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
            
            {expandedSection === 'notifications' && (
              <View style={styles.expandedContent}>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>푸시 알림 허용</Text>
                  <View style={styles.switchContainer}>
                    <View style={[styles.switch, styles.switchOn]}>
                      <View style={[styles.switchThumb, styles.switchThumbOn]} />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>브랜드 업체 알림 허용</Text>
                  <View style={styles.switchContainer}>
                    <View style={[styles.switch, styles.switchOn]}>
                      <View style={[styles.switchThumb, styles.switchThumbOn]} />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <View style={styles.notificationItem}>
                    <Text style={styles.subMenuText}>이벤트 및 혜택</Text>
                    <Text style={styles.marketingDate}>(마케팅 정보 수신 동의 2025.09.04)</Text>
                  </View>
                  <View style={styles.switchContainer}>
                    <View style={[styles.switch, styles.switchOn]}>
                      <View style={[styles.switchThumb, styles.switchThumbOn]} />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 6. 앱 정보 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => toggleSection('appInfo')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="information-circle-outline" size={20} color="#4A90E2" />
                <Text style={styles.settingText}>앱 정보</Text>
              </View>
              <Ionicons 
                name={expandedSection === 'appInfo' ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
            
            {expandedSection === 'appInfo' && (
              <View style={styles.expandedContent}>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>자주하는 질문</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>불편사항 신고하기</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>이용약관</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>개인정보처리방침</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>위치기반 서비스 이용약관</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.subMenuItem}>
                  <Text style={styles.subMenuText}>핸드폰 카메라 이용약관</Text>
                  <Ionicons name="chevron-forward" size={16} color="#999" />
                </TouchableOpacity>
              </View>
            )}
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
  placeholder: {
    width: 32,
  },
  settingsContainer: {
    paddingTop: 20,
  },
  settingSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginLeft: 12,
  },
  rewardBadge: {
    backgroundColor: '#FF6B00',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginLeft: 8,
  },
  rewardBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  expandedContent: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: 8,
  },
  subMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  subMenuText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  pointsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F8F9FA',
  },
  pointsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  pointsAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A90E2',
  },
  pointsNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFF9E6',
    marginBottom: 8,
  },
  noticeText: {
    fontSize: 12,
    color: '#FF9500',
    marginLeft: 6,
    flex: 1,
    lineHeight: 16,
  },
  expiredPoints: {
    backgroundColor: '#FFE5E5',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  expiredPointsText: {
    fontSize: 12,
    color: '#FF3B30',
    fontWeight: '600',
  },
  expiringPoints: {
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  expiringPointsText: {
    fontSize: 12,
    color: '#FF9500',
    fontWeight: '600',
  },
  couponBadge: {
    backgroundColor: '#4A90E2',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  couponBadgeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  switchContainer: {
    marginLeft: 12,
  },
  switch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E5EA',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  switchOn: {
    backgroundColor: '#34C759',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  switchThumbOn: {
    alignSelf: 'flex-end',
  },
  notificationItem: {
    flex: 1,
  },
  marketingDate: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  bottomSpacing: {
    height: 40,
  },
});
