import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Vibration,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePoints } from './_contexts/PointContext';
import { CapturesRepo } from '../lib/db/sqlite';

const { width, height } = Dimensions.get('window');

// 시뮬레이션용 브랜드 데이터
const SIMULATION_BRANDS = {
  '모닝 브랜드 컬렉션': {
    brands: ['스타벅스', '이디야', '컴포즈커피', '맥도날드', '서브웨이'],
    categories: ['카페', '패스트푸드'],
  },
  '런치타임 브랜드 헌트': {
    brands: ['배달의민족', '쿠팡이츠', '코카콜라', '칠성사이다', '롯데마트'],
    categories: ['배달', '음료', '유통'],
  },
  '이브닝 라이프스타일': {
    brands: ['넷플릭스', '유튜브', '올리브영', 'CU', 'GS25'],
    categories: ['엔터테인먼트', '뷰티', '편의점'],
  },
  '나이트 엔터테인먼트': {
    brands: ['아모레퍼시픽', '이니스프리', '더페이스샵', '에어팟', '샤오미'],
    categories: ['뷰티', '테크'],
  },
};

export default function SimulationCameraScreen() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [simulatedBrand, setSimulatedBrand] = useState<string>('');
  const [simulatedCategory, setSimulatedCategory] = useState<string>('');
  const [captureStarted, setCaptureStarted] = useState(false);
  const { updatePoints } = usePoints();

  const params = useLocalSearchParams();
  const brandName = params.brandName as string | undefined;
  const brandPoints = params.brandPoints ? parseInt(params.brandPoints as string) : 0;

  console.log('🎬 시뮬레이션 카메라 초기화:', { brandName, brandPoints });

  // 카메라 셔터 효과 (진동)
  const playCameraEffect = () => {
    try {
      // 짧은 진동으로 찰칵 효과 (iOS/Android 모두 지원)
      Vibration.vibrate(100);
      console.log('📸 찰칵! (진동 효과)');
    } catch (error) {
      console.log('진동 재생 실패 (무시 가능):', error);
    }
  };

  const handleCapture = () => {
    if (captureStarted) return;
    setCaptureStarted(true);
    simulatePhotoCapture();
  };

  const simulatePhotoCapture = async () => {
    console.log('🎬 시뮬레이션 촬영 시작!');
    setIsAnalyzing(true);

    // 즉시 찰칵 효과
    playCameraEffect();

    // 2초 후 결과 표시 (카메라 분석 시뮬레이션)
    setTimeout(async () => {
      const missionData = SIMULATION_BRANDS[brandName as keyof typeof SIMULATION_BRANDS];
      
      if (missionData) {
        // 랜덤 브랜드 선택
        const randomBrand = missionData.brands[Math.floor(Math.random() * missionData.brands.length)];
        const randomCategory = missionData.categories[Math.floor(Math.random() * missionData.categories.length)];
        
        console.log('🎯 인식된 브랜드:', randomBrand, randomCategory);
        
        setSimulatedBrand(randomBrand);
        setSimulatedCategory(randomCategory);
        
        // 시뮬레이션은 DB에 저장하지 않음 (포인트만 지급)
        console.log('🎬 시뮬레이션 완료 (DB 저장 안함):', randomBrand);
        
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }
    }, 2000);
  };

  const handleSave = async () => {
    console.log('💾 저장 버튼 클릭!', { brandPoints, brandName, simulatedBrand });
    
    if (brandPoints > 0 && brandName) {
      console.log('✅ 미션 모드로 저장 시작');
      
      // 포인트 지급 및 활동 기록
      updatePoints(brandPoints, `${brandName} 미션 완료`, 'photo');
      
      // 미션 진행률 업데이트
      await updateMissionProgress();
      
      Alert.alert(
        '미션 완료! 🎉',
        `${brandName} 촬영으로 ${brandPoints}P를 획득했습니다!\n브랜드: ${simulatedBrand}`,
        [{ text: '확인', onPress: () => {
          console.log('🔙 24시간 브랜드 페이지로 이동');
          router.replace('/twenty-four-hour-brands');
        }}]
      );
    } else {
      console.log('📸 일반 촬영 모드로 저장');
      Alert.alert(
        '촬영 완료',
        `${simulatedBrand} 제품이 인식되었습니다!`,
        [{ text: '확인', onPress: () => router.back() }]
      );
    }
  };

  const updateMissionProgress = async () => {
    try {
      console.log('🔄 미션 진행률 업데이트 시작...', { brandName });
      
      const today = new Date().toDateString();
      const stepProgressKey = `stepMissionProgress_${today}`;
      
      // 현재 진행률 로드
      const stepProgressData = await AsyncStorage.getItem(stepProgressKey);
      const stepProgress = stepProgressData ? JSON.parse(stepProgressData) : {};
      console.log('📊 현재 진행률:', stepProgress);
      
      // 미션 ID 결정 (brandName을 기반으로)
      let missionId = '';
      if (brandName?.includes('모닝')) missionId = '24hour_morning';
      else if (brandName?.includes('런치')) missionId = '24hour_lunch';
      else if (brandName?.includes('이브닝')) missionId = '24hour_evening';
      else if (brandName?.includes('나이트')) missionId = '24hour_night';
      
      console.log('🎯 미션 ID:', missionId);
      
      if (!missionId) {
        console.warn('⚠️ 미션 ID를 찾을 수 없습니다');
        return;
      }
      
      // 미션 진행률 초기화
      if (!stepProgress[missionId]) {
        stepProgress[missionId] = {};
        console.log('🆕 새 미션 초기화:', missionId);
      }
      
      // 다음 단계 찾기 (step1, step2, step3)
      let nextStep = 1;
      while (stepProgress[missionId][`step${nextStep}`] && nextStep <= 3) {
        nextStep++;
      }
      
      console.log('➡️ 다음 단계:', nextStep);
      
      // 아직 완료 안 된 단계에 체크
      if (nextStep <= 3) {
        stepProgress[missionId][`step${nextStep}`] = true;
        await AsyncStorage.setItem(stepProgressKey, JSON.stringify(stepProgress));
        console.log(`✅ 미션 진행률 업데이트: ${missionId} - step${nextStep} 완료`);
        console.log('💾 저장된 진행률:', stepProgress);
      } else {
        console.log('⚠️ 미션이 이미 완료되었습니다 (3/3)');
      }
    } catch (error) {
      console.error('❌ 미션 진행률 업데이트 실패:', error);
    }
  };

  const handleRetake = () => {
    console.log('🔄 다시 촬영');
    setAnalysisComplete(false);
    setSimulatedBrand('');
    setSimulatedCategory('');
    setCaptureStarted(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>시뮬레이션 촬영</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        {!analysisComplete ? (
          <>
            <View style={styles.cameraView}>
              <View style={styles.scanFrame}>
                <View style={styles.corner} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
              </View>
              
              {isAnalyzing ? (
                <View style={styles.analyzingOverlay}>
                  <ActivityIndicator size="large" color="#4A90E2" />
                  <Text style={styles.analyzingText}>제품을 분석하고 있습니다...</Text>
                  <Text style={styles.analyzingSubtext}>AI가 브랜드를 인식 중입니다</Text>
                </View>
              ) : (
                <Text style={styles.instructionText}>
                  {brandName} 미션{'\n'}
                  아래 버튼을 눌러 촬영하세요
                </Text>
              )}
            </View>

            {!isAnalyzing && !analysisComplete && (
              <View style={styles.cameraControls}>
                <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
                  <View style={styles.captureButtonInner} />
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : (
          <View style={styles.resultContainer}>
            <ScrollView style={styles.resultScroll}>
              <View style={styles.resultHeader}>
                <Ionicons name="checkmark-circle" size={64} color="#4CAF50" />
                <Text style={styles.resultTitle}>브랜드 인식 완료!</Text>
              </View>

              <View style={styles.analysisSection}>
                <Text style={styles.sectionTitle}>📦 제품 정보</Text>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>카테고리:</Text>
                  <Text style={styles.infoValue}>{simulatedCategory}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>브랜드:</Text>
                  <Text style={styles.infoValue}>{simulatedBrand}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>제품명:</Text>
                  <Text style={styles.infoValue}>{simulatedBrand} 제품</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>신뢰도:</Text>
                  <Text style={styles.infoValue}>95.0%</Text>
                </View>
              </View>

              <View style={styles.analysisSection}>
                <Text style={styles.sectionTitle}>🎯 미션 정보</Text>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>미션:</Text>
                  <Text style={styles.infoValue}>{brandName}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>획득 포인트:</Text>
                  <Text style={styles.infoValue}>{brandPoints}P</Text>
                </View>
              </View>

              <View style={styles.analysisSection}>
                <Text style={styles.sectionTitle}>📝 인식 결과</Text>
                <Text style={styles.extractedText}>
                  [시뮬레이션 모드]{'\n'}
                  브랜드: {simulatedBrand}{'\n'}
                  카테고리: {simulatedCategory}{'\n'}
                  신뢰도: 95%
                </Text>
              </View>
            </ScrollView>
          </View>
        )}
      </View>

      {analysisComplete && (
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.retakeButton} onPress={handleRetake}>
            <Ionicons name="camera-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>다시 촬영</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Ionicons name="checkmark-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>저장</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#000',
  },
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  cameraView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  scanFrame: {
    width: width * 0.8,
    height: width * 0.8,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderColor: '#4A90E2',
    top: 0,
    left: 0,
  },
  topRight: {
    borderLeftWidth: 0,
    borderRightWidth: 3,
    right: 0,
    left: undefined,
  },
  bottomLeft: {
    borderTopWidth: 0,
    borderBottomWidth: 3,
    bottom: 0,
    top: undefined,
  },
  bottomRight: {
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    right: 0,
    bottom: 0,
    left: undefined,
    top: undefined,
  },
  instructionText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 30,
    textAlign: 'center',
    lineHeight: 24,
  },
  analyzingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  analyzingText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
  },
  analyzingSubtext: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  resultContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  resultScroll: {
    flex: 1,
    padding: 20,
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  analysisSection: {
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#ccc',
    width: 100,
  },
  infoValue: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
    fontWeight: '600',
  },
  extractedText: {
    fontSize: 14,
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 8,
    fontFamily: 'monospace',
    lineHeight: 20,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#666',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#000',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#4A90E2',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4A90E2',
  },
});

