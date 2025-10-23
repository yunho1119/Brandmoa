// @ts-ignore
import { useRouter, useRootNavigationState } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const navState = useRootNavigationState();
  const earthScale = useRef(new Animated.Value(0.1)).current;
  const earthOpacity = useRef(new Animated.Value(0)).current;
  const earthTranslateY = useRef(new Animated.Value(height)).current;
  const brandMoaOpacity = useRef(new Animated.Value(0)).current;
  const brandMoaScale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // 타임아웃 추가: 최대 5초 후에는 강제로 다음 화면으로 이동
    const timeoutId = setTimeout(() => {
      console.log('⏰ 타임아웃: 강제로 signup 페이지로 이동');
      router.replace('/signup');
    }, 5000);

    // 루트 네비게이션이 준비되기 전에는 아무 것도 하지 않음
    if (!navState?.key) {
      console.log('⏳ 루트 네비게이션 대기 중...');
      return () => clearTimeout(timeoutId);
    }

    console.log('✅ 루트 네비게이션 준비 완료, 애니메이션 시작');
    const animationSequence = Animated.sequence([
      // 1. 지구가 멀리서 등장
      Animated.parallel([
        Animated.timing(earthOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(earthTranslateY, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(earthScale, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
      // 2. BrandMoa 텍스트 등장
      Animated.parallel([
        Animated.timing(brandMoaOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(brandMoaScale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      // 3. 잠시 대기
      Animated.delay(1000),
    ]);

    animationSequence.start(() => {
      // 애니메이션 완료 후 메인 페이지로 이동
      clearTimeout(timeoutId);
      router.replace('/signup');
    });

    return () => {
      clearTimeout(timeoutId);
      animationSequence.stop();
    };
  }, [navState?.key]);

  return (
    <View
      style={[styles.container, styles.whiteBackground]}
    >
      <SafeAreaView style={styles.flex}>
        <View style={styles.content}>
        {/* 귀여운 지구 애니메이션 */}
        <Animated.View
          style={[
            styles.earthContainer,
            {
              opacity: earthOpacity,
              transform: [
                { translateY: earthTranslateY },
                { scale: earthScale },
              ],
            },
          ]}
        >
          {/* 첫 번째 BrandMoa 제거됨 */}

        </Animated.View>

        {/* BrandMoa 텍스트 */}
        <Animated.View
          style={[
            styles.brandContainer,
            {
              opacity: brandMoaOpacity,
              transform: [{ scale: brandMoaScale }],
            },
          ]}
        >
          <Text style={styles.brandText}>BrandMoa</Text>
          <Text style={styles.tagline}>나와 함께하는 브랜드들과 소통하세요</Text>
        </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  whiteBackground: {
    backgroundColor: '#FFFFFF',
  },
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  earthContainer: {
    marginBottom: 60,
  },


  brandContainer: {
    alignItems: 'center',
    marginTop: -40, // 위쪽으로 이동
  },
  brandText: {
    fontSize: 56,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    fontFamily: 'System',
  },
  tagline: {
    fontSize: 18,
    color: '#333333',
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 1,
    lineHeight: 24,
  },
});
