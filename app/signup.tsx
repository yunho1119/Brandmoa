import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, Linking, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// 브랜드 데이터 - 아이콘과 브랜드 색상 사용 (20개로 5줄 완성)
const brands = [
  { id: '1', name: 'Apple', icon: 'logo-apple', color: '#A6A6A6' },
  { id: '2', name: 'Google', icon: 'logo-google', color: '#4285F4' },
  { id: '3', name: 'Facebook', icon: 'logo-facebook', color: '#1877F2' },
  { id: '4', name: 'Twitter', icon: 'logo-twitter', color: '#1DA1F2' },
  { id: '5', name: 'Instagram', icon: 'logo-instagram', color: '#E4405F' },
  { id: '6', name: 'Youtube', icon: 'logo-youtube', color: '#FF0000' },
  { id: '7', name: 'Amazon', icon: 'logo-amazon', color: '#FF9900' },
  { id: '8', name: 'Microsoft', icon: 'logo-windows', color: '#00BCF2' },
  { id: '9', name: 'GitHub', icon: 'logo-github', color: '#FFFFFF' },
  { id: '10', name: 'LinkedIn', icon: 'logo-linkedin', color: '#0A66C2' },
  { id: '11', name: 'Discord', icon: 'logo-discord', color: '#5865F2' },
  { id: '12', name: 'Twitch', icon: 'logo-twitch', color: '#9146FF' },
  { id: '13', name: 'TikTok', icon: 'videocam', color: '#FF0050' },
  { id: '14', name: 'Snapchat', icon: 'camera', color: '#FFFC00' },
  { id: '15', name: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366' },
  { id: '16', name: 'Skype', icon: 'logo-skype', color: '#00AFF0' },
  { id: '17', name: 'Spotify', icon: 'musical-notes', color: '#1DB954' },
  { id: '18', name: 'Netflix', icon: 'play', color: '#E50914' },
  { id: '19', name: 'Uber', icon: 'car-sport', color: '#FFFFFF' },
  { id: '20', name: 'Airbnb', icon: 'home', color: '#FF5A5F' }
];

// 브랜드 아이템 컴포넌트 - 브랜드 아이콘과 이름 표시
const BrandItem = ({ brand }: { brand: typeof brands[0] }) => (
  <TouchableOpacity style={styles.brandItem}>
    <View style={styles.brandIconContainer}>
      <Ionicons 
        name={brand.icon as any}
        size={32} 
        color={brand.color}
      />
    </View>
    <Text style={styles.brandName}>{brand.name}</Text>
  </TouchableOpacity>
);

export default function SignupScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* 로고 */}
          <View style={styles.logoContainer}>
            <Text style={styles.appTitle}>BrandMoa</Text>
            <Text style={styles.subtitle}>나와 함께하는 브랜드들과 소통하세요</Text>
          </View>

          {/* 브랜드 갤러리 */}
          <View style={styles.brandsSection}>
            <Text style={styles.sectionTitle}>Life Brand</Text>
            <FlatList
              data={brands}
              renderItem={({ item }) => <BrandItem brand={item} />}
              keyExtractor={(item) => item.id}
              numColumns={4}
              scrollEnabled={false}
              contentContainerStyle={styles.brandsGrid}
              columnWrapperStyle={styles.brandRow}
              ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />
          </View>

          {/* 소셜 로그인 버튼들 */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.socialButton}
              onPress={() => Linking.openURL('https://accounts.google.com/v3/signin/identifier?authuser=0&continue=https%3A%2F%2Fmyaccount.google.com%2F&ec=GAlAwAE&hl=ko&service=accountsettings&flowName=GlifWebSignIn&flowEntry=AddSession&dsh=S505255106%3A1756691946227274')}
            >
              <Ionicons name="logo-google" size={20} color="#000" />
              <Text style={styles.socialButtonText}>Google로 계속하기</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.socialButton, styles.kakaoButton]}
              onPress={() => Linking.openURL('https://kauth.kakao.com/oauth/authorize?client_id=your_app_key&redirect_uri=your_redirect_uri&response_type=code')}
            >
              <View style={styles.kakaoIcon}>
                <Text style={styles.kakaoIconText}>K</Text>
              </View>
              <Text style={[styles.socialButtonText, styles.kakaoButtonText]}>카카오로 계속하기</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.socialButton, styles.naverButton]}
              onPress={() => Linking.openURL('https://nid.naver.com/nidlogin.login?mode=form&url=https://www.naver.com/')}
            >
              <Text style={styles.naverIcon}>N</Text>
              <Text style={[styles.socialButtonText, styles.naverButtonText]}>네이버로 로그인하기</Text>
            </TouchableOpacity>
          </View>

          {/* 계정 만들기 버튼 */}
          <TouchableOpacity style={styles.createAccountButton} onPress={() => router.push('/signup/register')}>
            <Text style={styles.createAccountText}>계정 만들기</Text>
          </TouchableOpacity>

          {/* 법적 고지 */}
          <Text style={styles.legalText}>
            가입하면 BrandMoa의 이용약관, 개인정보 처리방침, 쿠키 사용에 동의하게 됩니다.
          </Text>

          {/* 로그인 링크 */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              이미 계정이 있으세요?{' '}
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.loginLink}>로그인하기</Text>
              </TouchableOpacity>
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1DA1F2',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8899A6',
    textAlign: 'center',
  },
  brandsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  brandsGrid: {
    paddingHorizontal: 8,
  },
  brandRow: {
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  brandItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '22%',
    marginVertical: 10,
    minHeight: 85,
  },
  brandIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 8,
  },
  brandName: {
    fontSize: 9,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
    opacity: 0.9,
    lineHeight: 12,
  },

  buttonContainer: {
    marginBottom: 20,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 12,
  },
  socialButtonText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
  },
  kakaoIcon: {
    width: 20,
    height: 20,
    backgroundColor: '#000000',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kakaoIconText: {
    color: '#FEE500',
    fontSize: 12,
    fontWeight: 'bold',
  },
  kakaoButtonText: {
    color: '#000000',
  },
  naverButton: {
    backgroundColor: '#03C75A',
  },
  naverIcon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    width: 20,
    textAlign: 'center',
  },
  naverButtonText: {
    color: '#FFFFFF',
  },
  divider: {
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerText: {
    color: '#FFFFFF',
    fontSize: 14,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
  },
  createAccountButton: {
    backgroundColor: '#1DA1F2',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  createAccountText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  legalText: {
    color: '#8899A6',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 40,
  },
  loginContainer: {
    alignItems: 'center',
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  loginLink: {
    color: '#1DA1F2',
    fontWeight: '600',
  },
});
