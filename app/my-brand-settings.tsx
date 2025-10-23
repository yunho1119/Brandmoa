import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function MyBrandSettingsScreen() {
  const { currentPoints } = usePoints();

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
          <Text style={styles.headerTitle}>브랜드 설정</Text>
          <View style={styles.placeholder} />
        </View>

        {/* 설정 메뉴들 */}
        <View style={styles.settingsContainer}>
          
          {/* Brand 프로필 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => router.push('/brand-profile-setup')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="person-circle-outline" size={24} color="#4A90E2" />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Brand 프로필</Text>
                  <Text style={styles.settingDescription}>직업, 관심사, 브랜드 선호도 설정</Text>
                </View>
              </View>
              <View style={styles.settingRight}>
                <View style={styles.rewardBadge}>
                  <Ionicons name="gift" size={12} color="#FFFFFF" />
                  <Text style={styles.rewardBadgeText}>100P</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Brand 광고주 설정 */}
          <View style={styles.settingSection}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => router.push('/brand-advertiser-setup')}
            >
              <View style={styles.settingLeft}>
                <Ionicons name="megaphone-outline" size={24} color="#4A90E2" />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Brand 광고주 설정</Text>
                  <Text style={styles.settingDescription}>맞춤형 브랜드 광고 및 알림 설정</Text>
                </View>
              </View>
              <View style={styles.settingRight}>
                <View style={styles.rewardBadge}>
                  <Ionicons name="gift" size={12} color="#FFFFFF" />
                  <Text style={styles.rewardBadgeText}>200P</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </View>
            </TouchableOpacity>
          </View>

          {/* 추가 정보 */}
          <View style={styles.infoSection}>
            <View style={styles.infoCard}>
              <View style={styles.infoHeader}>
                <Ionicons name="analytics-outline" size={20} color="#4A90E2" />
                <Text style={styles.infoTitle}>브랜드 DNA 분석</Text>
              </View>
              <Text style={styles.infoDescription}>
                위 설정들을 완료하시면 나만의 브랜드 DNA 분석 결과를 받아보실 수 있어요!
              </Text>
              <View style={styles.benefitsList}>
                <View style={styles.benefitItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#34C759" />
                  <Text style={styles.benefitText}>개인 맞춤 브랜드 추천</Text>
                </View>
                <View style={styles.benefitItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#34C759" />
                  <Text style={styles.benefitText}>브랜드 성향 분석 리포트</Text>
                </View>
                <View style={styles.benefitItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#34C759" />
                  <Text style={styles.benefitText}>맞춤형 미션 및 혜택</Text>
                </View>
              </View>
            </View>
          </View>

          {/* 현재 포인트 정보 */}
          <View style={styles.pointsSection}>
            <View style={styles.pointsCard}>
              <View style={styles.pointsHeader}>
                <Ionicons name="wallet-outline" size={20} color="#FF6B00" />
                <Text style={styles.pointsTitle}>현재 적립금</Text>
              </View>
              <Text style={styles.pointsAmount}>{currentPoints.toLocaleString()}P</Text>
              <Text style={styles.pointsDescription}>
                설정 완료 시 최대 300P를 추가로 받을 수 있어요!
              </Text>
            </View>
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rewardBadge: {
    backgroundColor: '#FF6B00',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rewardBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  infoSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  infoDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  benefitText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  pointsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  pointsCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE5B3',
  },
  pointsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  pointsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B00',
  },
  pointsAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6B00',
    marginBottom: 8,
  },
  pointsDescription: {
    fontSize: 12,
    color: '#B8860B',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 40,
  },
});
