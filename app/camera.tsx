import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { getBrandByKey } from '../lib/data/brandData';
import AIAnalysisService, { ProductAnalysisResult } from '../lib/services/aiAnalysisService';
import * as FileSystem from 'expo-file-system/legacy';
import { moveToPermanent } from '../lib/db/storage';
import { CapturesRepo } from '../lib/db/sqlite';
import { getCameraInfoByCategory } from '../lib/services/cameraInfoService';
import { usePoints } from './_contexts/PointContext';

const { width, height } = Dimensions.get('window');


export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ProductAnalysisResult | null>(null);
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [selectedProductType, setSelectedProductType] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);
  const { updatePoints } = usePoints();

  const params = useLocalSearchParams();
  const brandName = params.brandName as string | undefined;
  const brandKey = params.brandKey as string | undefined;
  const brandPoints = params.brandPoints ? parseInt(params.brandPoints as string) : 0;
  
  // 브랜드 정보와 카메라 가이드 가져오기
  console.log('📷 카메라 파라미터:', { brandName, brandKey, brandPoints });
  const brandInfo = brandKey ? getBrandByKey(brandKey) : null;
  console.log('📷 브랜드 정보:', brandInfo);
  const cameraInfo = brandInfo ? getCameraInfoByCategory(brandInfo.category) : null;

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.message}>카메라 권한을 확인하는 중...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={80} color="#4A90E2" />
          <Text style={styles.permissionTitle}>카메라 권한이 필요합니다</Text>
          <Text style={styles.permissionMessage}>
            BrandMoa는 제품을 촬영하여 브랜드와 제품 정보를 분석하기 위해 카메라에 접근해야 합니다.
          </Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>카메라 권한 허용</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const takePicture = async () => {
    if (!cameraRef.current) {
      Alert.alert('오류', '카메라 참조가 없습니다.');
      return;
    }

    try {
      console.log('📸 사진 촬영 시작...');
      
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });
      
      console.log('📷 촬영된 사진:', photo);
      
      if (!photo || !photo.uri) {
        throw new Error('사진 촬영이 실패했습니다.');
      }
      
      console.log('🔄 이미지 최적화 시작...');
      
      // 이미지 크기 조정 및 최적화
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        photo.uri,
        [{ resize: { width: 800 } }],
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
      );
      
      console.log('✅ 이미지 최적화 완료:', manipulatedImage.uri);
      
      // 먼저 임시 경로에서 영구 경로로 이동 (브랜드 미상 상태로 unknown 디렉토리)
      const permanentPath = await moveToPermanent(manipulatedImage.uri);
      console.log('💾 영구 저장 경로:', permanentPath);
      
      setCapturedImage(permanentPath);
      await analyzeProduct(permanentPath);
      
    } catch (error) {
      console.error('❌ 사진 촬영 오류:', error);
      Alert.alert('오류', `사진 촬영에 실패했습니다.\n${error.message || '알 수 없는 오류'}`);
    }
  };

  const analyzeProduct = async (imageUri: string) => {
    setIsAnalyzing(true);
    
    try {
      console.log('\n\n');
      console.log('═══════════════════════════════════════════');
      console.log('🎯 제품 분석 시작');
      console.log('═══════════════════════════════════════════');
      console.log('📸 이미지 경로:', imageUri);
      console.log('🏷️ 브랜드 정보 제공:', brandInfo ? `${brandInfo.name} (${brandInfo.category})` : '없음 (Vision API로 자동 인식)');
      console.log('═══════════════════════════════════════════\n');
      
      // 실제 AI 분석 서비스 사용
      const aiService = AIAnalysisService.getInstance();
      const analysisResult = brandInfo 
        ? await aiService.analyzeProduct(imageUri, {
            name: brandInfo.name,
            category: brandInfo.category,
            keywords: brandInfo.keywords
          })
        : await aiService.analyzeProduct(imageUri);
      
      console.log('\n═══════════════════════════════════════════');
      console.log('✅ 제품 분석 완료!');
      console.log('═══════════════════════════════════════════');
      console.log('📦 카테고리:', analysisResult.category);
      console.log('🏷️ 브랜드:', analysisResult.brand);
      console.log('📝 제품명:', analysisResult.productName);
      console.log('🎯 신뢰도:', (analysisResult.confidence * 100).toFixed(1) + '%');
      console.log('═══════════════════════════════════════════\n\n');
      
      setAnalysisResult(analysisResult);

      // 분석 결과를 DB에 저장 (브랜드 확정 후 파일을 브랜드 디렉토리로 재배치할 수도 있으나, 우선 DB만 기록)
      try {
        await CapturesRepo.insert({
          uri: imageUri,
          brand: analysisResult.brand,
          category: analysisResult.category,
          productName: analysisResult.productName,
          extractedText: analysisResult.extractedText,
          confidence: analysisResult.confidence,
          createdAt: Date.now(),
        });
        console.log('🗄️ 캡처 DB 저장 완료');
        
        // 사진 촬영 활동 기록 추가 (브랜드 미션이 아닌 일반 촬영인 경우)
        if (!brandPoints || brandPoints === 0) {
          updatePoints(0, `${analysisResult.brand} 제품 촬영`, 'photo');
        }
      } catch (e) {
        console.error('🗄️ 캡처 DB 저장 오류:', e);
      }
      
    } catch (error: any) {
      console.error('❌ 제품 분석 오류:', error);
      console.error('❌ 오류 상세:', error.message);
      Alert.alert('오류', `제품 분석에 실패했습니다.\n\n${error.message || '알 수 없는 오류'}\n\n터미널 로그를 확인하세요.`);
    } finally {
      setIsAnalyzing(false);
    }
  };


  const retakePicture = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
  };

  const saveAnalysis = () => {
    if (analysisResult && capturedImage) {
      // 브랜드 정보가 있으면 해당 브랜드의 이름/카테고리를 강제 사용
      const finalBrand = brandInfo?.name || brandName || analysisResult.brand;
      const finalCategory = brandInfo?.category || analysisResult.category;
      
      console.log('📸 제품 사진 저장 완료:', finalBrand, finalCategory);
      
      // DB에만 저장 (analyzeProduct에서 이미 저장됨 - 중복 저장 방지)
      // addProductPhoto 호출 제거 - DB가 단일 source of truth

      if (brandPoints > 0 && brandName) {
        updatePoints(brandPoints, `${brandName} 제품 촬영`, 'photo');
        Alert.alert(
          '미션 완료! 🎉',
          `${brandName} 제품 촬영으로 ${brandPoints}P를 획득했습니다!\n제품 사진이 저장되었습니다.`,
          [{ text: '확인', onPress: () => router.back() }]
        );
      } else {
        Alert.alert(
          '분석 완료',
          `${analysisResult.brand} ${analysisResult.productName} 분석이 완료되었습니다!\n제품 사진이 저장되었습니다.`,
          [{ text: '확인', onPress: () => router.back() }]
        );
      }
    }
  };

  if (capturedImage) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        
        <View style={styles.header}>
          <TouchableOpacity onPress={retakePicture} style={styles.headerButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>제품 분석</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.imageContainer}>
          <Image source={{ uri: capturedImage }} style={styles.capturedImage} />
          
          {isAnalyzing ? (
            <View style={styles.analyzingOverlay}>
              <ActivityIndicator size="large" color="#4A90E2" />
              <Text style={styles.analyzingText}>제품을 분석하고 있습니다...</Text>
            </View>
          ) : analysisResult ? (
            <View style={styles.analysisContainer}>
              <ScrollView style={styles.analysisScroll}>
                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>📦 제품 정보</Text>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>카테고리:</Text>
                    <Text style={styles.infoValue}>{analysisResult.category}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>브랜드:</Text>
                    <Text style={styles.infoValue}>{analysisResult.brand}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>제품명:</Text>
                    <Text style={styles.infoValue}>{analysisResult.productName}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>신뢰도:</Text>
                    <Text style={styles.infoValue}>{(analysisResult.confidence * 100).toFixed(1)}%</Text>
                  </View>
                </View>


                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>📝 리뷰 요약</Text>
                  <View style={styles.reviewHeader}>
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={16} color="#FFD700" />
                      <Text style={styles.ratingText}>{analysisResult.reviewSummary.overallRating.toFixed(1)}</Text>
                    </View>
                    <Text style={styles.reviewCount}>({analysisResult.reviewSummary.totalReviews}개 리뷰)</Text>
                  </View>
                  
                  <View style={styles.keyPointsContainer}>
                    <Text style={styles.keyPointsTitle}>주요 포인트</Text>
                    {analysisResult.reviewSummary.keyPoints.map((point, index) => (
                      <Text key={index} style={styles.keyPointItem}>• {point}</Text>
                    ))}
                  </View>
                  
                  <View style={styles.summaryContainer}>
                    <Text style={styles.summaryTitle}>요약</Text>
                    <Text style={styles.summaryText}>{analysisResult.reviewSummary.summary}</Text>
                  </View>
                </View>

                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>🛍️ 같은 브랜드 추천</Text>
                  <View style={styles.relatedProductsContainer}>
                    <Text style={styles.relatedProductItem}>• {analysisResult.brand} {analysisResult.productName} 시리즈</Text>
                    <Text style={styles.relatedProductItem}>• {analysisResult.brand} 인기 제품</Text>
                    <Text style={styles.relatedProductItem}>• {analysisResult.brand} 신상품</Text>
                  </View>
                </View>

                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>⭐ 경쟁 브랜드</Text>
                  <View style={styles.recommendedProductsContainer}>
                    {(() => {
                      const brandService = new (require('../lib/services/brandRecognitionService').BrandRecognitionService)();
                      const competitors = brandService.getCompetitorBrands(analysisResult.brand);
                      if (competitors.length > 0) {
                        return competitors.map((competitor, index) => (
                          <Text key={index} style={styles.recommendedProductItem}>• {competitor} - {analysisResult.category} 제품</Text>
                        ));
                      } else {
                        const sameCategory = brandService.getSameCategoryBrands(analysisResult.category, analysisResult.brand);
                        return sameCategory.map((brand, index) => (
                          <Text key={index} style={styles.recommendedProductItem}>• {brand} - {analysisResult.category} 제품</Text>
                        ));
                      }
                    })()}
                  </View>
                </View>

                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>📈 브랜드 분석</Text>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>브랜드 가치:</Text>
                    <Text style={styles.infoValue}>{analysisResult.brandAnalysis.brandValue.toFixed(1)}/100</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>시장 포지션:</Text>
                    <Text style={styles.infoValue}>{analysisResult.brandAnalysis.marketPosition}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>타겟 고객:</Text>
                    <Text style={styles.infoValue}>{analysisResult.brandAnalysis.targetAudience.join(', ')}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>브랜드 감성:</Text>
                    <Text style={styles.infoValue}>{(analysisResult.brandAnalysis.brandSentiment * 100).toFixed(1)}%</Text>
                  </View>
                </View>

                {analysisResult.categorySpecifics && (
                  <View style={styles.analysisSection}>
                    <Text style={styles.sectionTitle}>🔬 카테고리별 전문 분석</Text>
                    {Object.entries(analysisResult.categorySpecifics).map(([key, value], index) => (
                      <View key={index} style={styles.infoRow}>
                        <Text style={styles.infoLabel}>{key}:</Text>
                        <Text style={styles.infoValue}>
                          {Array.isArray(value) ? value.join(', ') : value}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                <View style={styles.analysisSection}>
                  <Text style={styles.sectionTitle}>📄 추출된 텍스트</Text>
                  <Text style={styles.extractedText}>{analysisResult.extractedText}</Text>
                </View>
              </ScrollView>
            </View>
          ) : null}
        </View>

        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.retakeButton} onPress={retakePicture}>
            <Ionicons name="camera-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>다시 촬영</Text>
          </TouchableOpacity>
          
          {analysisResult && (
            <TouchableOpacity style={styles.saveButton} onPress={saveAnalysis}>
              <Ionicons name="checkmark-outline" size={24} color="#fff" />
              <Text style={styles.buttonText}>저장</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>제품 촬영</Text>
        <TouchableOpacity onPress={toggleCameraFacing} style={styles.headerButton}>
          <Ionicons name="camera-reverse-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.cameraOverlay}>
          <View style={styles.scanFrame}>
            <View style={styles.corner} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
          
          <Text style={styles.instructionText}>
            제품을 프레임 안에 맞춰주세요
          </Text>
        </View>
      </CameraView>

      <View style={styles.cameraControls}>
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <View style={styles.captureButtonInner} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    color: '#fff',
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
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
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    left: 'auto',
  },
  bottomLeft: {
    borderTopWidth: 0,
    borderBottomWidth: 3,
    bottom: 0,
    top: 'auto',
  },
  bottomRight: {
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    right: 0,
    bottom: 0,
    left: 'auto',
    top: 'auto',
  },
  instructionText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 30,
    textAlign: 'center',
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
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  capturedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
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
  analysisContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    maxHeight: height * 0.6,
  },
  analysisScroll: {
    padding: 20,
  },
  analysisSection: {
    marginBottom: 20,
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
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
  },
  extractedText: {
    fontSize: 14,
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 10,
    borderRadius: 8,
    fontFamily: 'monospace',
  },
  sentimentBar: {
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 10,
  },
  sentimentPositive: {
    backgroundColor: '#4CAF50',
  },
  sentimentNegative: {
    backgroundColor: '#F44336',
  },
  sentimentNeutral: {
    backgroundColor: '#FF9800',
  },
  sentimentText: {
    fontSize: 12,
    color: '#ccc',
    textAlign: 'center',
  },
  recommendationItem: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  reviewItem: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  priceText: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  trendingText: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  ratingText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  reviewCount: {
    fontSize: 12,
    color: '#ccc',
  },
  keyPointsContainer: {
    marginBottom: 15,
  },
  keyPointsTitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 10,
  },
  keyPointItem: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  summaryContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 8,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#fff',
    lineHeight: 20,
  },
  relatedProductsContainer: {
    marginBottom: 10,
  },
  relatedProductItem: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  recommendedProductsContainer: {
    marginBottom: 10,
  },
  recommendedProductItem: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: '#000',
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#666',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    backgroundColor: '#000',
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  permissionMessage: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
