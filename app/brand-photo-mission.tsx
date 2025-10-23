import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { brandData } from '../lib/data/brandData';
import { usePoints } from './_contexts/PointContext';
import { useProducts } from './_contexts/ProductContext';

const { width } = Dimensions.get('window');

interface Brand {
  id: string;
  name: string;
  category: string;
  image: string;
  color: string;
  points: number;
}

export default function BrandPhotoMission() {
  const router = useRouter();
  const { updatePoints } = usePoints();
  const { addProductPhoto, productPhotos } = useProducts();
  
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [showMissionDetail, setShowMissionDetail] = useState(false);
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({});

  // brandData에서 브랜드 목록 생성
  const brands: Brand[] = Object.entries(brandData).map(([key, brand], index) => ({
    id: key,
    name: brand.name,
    category: brand.category,
    image: brand.logoUrl,
    color: '#4A90E2', // 기본 색상
    points: 50, // 기본 포인트
  }));

  const handleBrandSelect = (brand: Brand) => {
    setSelectedBrand(brand);
    setShowMissionDetail(true);
  };

  const handleCameraCapture = () => {
    if (!selectedBrand) {
      Alert.alert('브랜드 선택', '먼저 브랜드를 선택해주세요!');
      return;
    }
    
    // brandData에서 해당 브랜드의 상세 정보 가져오기
    const brandKey = selectedBrand.id;
    const brandInfo = brandData[brandKey];
    
    if (!brandInfo) {
      Alert.alert('오류', '브랜드 정보를 찾을 수 없습니다.');
      return;
    }
    
    // 브랜드 정보를 카메라 화면으로 전달 (브랜드디테일과 동일한 방식)
    router.push({
      pathname: '/camera',
      params: {
        brandName: brandInfo.name,
        brandCategory: brandInfo.category,
        brandKey: brandKey,
        brandPoints: selectedBrand.points.toString(),
      },
    } as any);
  };

  const handleBackPress = () => {
    if (showMissionDetail) {
      setShowMissionDetail(false);
      setSelectedBrand(null);
    } else {
      router.back();
    }
  };


  // 선택된 브랜드의 촬영된 사진들만 필터링
  const selectedBrandPhotos = selectedBrand 
    ? productPhotos.filter(photo => photo.brand === selectedBrand.name)
    : [];

  // 브랜드별 미션 정보
  const getBrandMission = (brandKey: string) => {
    const brandInfo = brandData[brandKey];
    if (!brandInfo) return '해당 브랜드의 제품을 찍어주세요!';
    
    const categoryMissions: { [key: string]: string } = {
      '스포츠': `${brandInfo.name} 운동화나 스포츠웨어를 찍어주세요!`,
      '푸드': `${brandInfo.name} 음식이나 매장을 찍어주세요!`,
      '테크': `${brandInfo.name} 전자제품을 찍어주세요!`,
      '패션': `${brandInfo.name} 의류나 액세서리를 찍어주세요!`,
      '뷰티': `${brandInfo.name} 화장품이나 뷰티 제품을 찍어주세요!`,
      '모빌리티': `${brandInfo.name} 자동차나 모빌리티 제품을 찍어주세요!`,
      '카페': `${brandInfo.name} 커피나 음료를 찍어주세요!`,
      '패스트푸드': `${brandInfo.name} 패스트푸드를 찍어주세요!`,
    };
    
    return categoryMissions[brandInfo.category] || `${brandInfo.name} 제품을 찍어주세요!`;
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Brand 사진찍고 상품 받기!</Text>
        <View style={styles.placeholder} />
      </View>

      {!showMissionDetail ? (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* 촬영 가이드 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>촬영 가이드</Text>
            <View style={styles.guideCard}>
              <View style={styles.guideItem}>
                <View style={styles.guideNumber}>
                  <Text style={styles.guideNumberText}>1</Text>
                </View>
                <Text style={styles.guideText}>브랜드를 선택하세요</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={styles.guideNumber}>
                  <Text style={styles.guideNumberText}>2</Text>
                </View>
                <Text style={styles.guideText}>카메라 버튼을 눌러 촬영하세요</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={styles.guideNumber}>
                  <Text style={styles.guideNumberText}>3</Text>
                </View>
                <Text style={styles.guideText}>포인트를 획득하세요!</Text>
              </View>
            </View>
          </View>

          {/* 미션 설명 */}
          <View style={styles.missionCard}>
            <View style={styles.missionHeader}>
              <Text style={styles.missionEmoji}>📸</Text>
              <Text style={styles.missionTitle}>브랜드 사진 촬영 미션</Text>
            </View>
            <Text style={styles.missionDescription}>
              브랜드를 선택하고 해당 브랜드의 제품을 촬영해보세요!{'\n'}
              촬영한 사진으로 포인트를 획득할 수 있습니다.
            </Text>
            <View style={styles.missionReward}>
              <Ionicons name="gift" size={16} color="#4A90E2" />
              <Text style={styles.rewardText}>브랜드별 포인트 지급</Text>
            </View>
          </View>

          {/* 브랜드 선택 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>브랜드 선택</Text>
            <Text style={styles.sectionSubtitle}>촬영할 브랜드를 선택해주세요</Text>
            
            <View style={styles.brandGrid}>
              {brands.map((brand) => (
                <TouchableOpacity
                  key={brand.id}
                  style={[
                    styles.brandCard,
                    selectedBrand?.id === brand.id && styles.selectedBrandCard,
                    { borderColor: brand.color }
                  ]}
                  onPress={() => handleBrandSelect(brand)}
                >
                  <View style={[styles.brandIcon, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0' }]}>
                    {!imageErrors[brand.id] ? (
                      <Image 
                        source={{ uri: brand.image }} 
                        style={styles.brandLogo}
                        resizeMode="contain"
                        onError={() => {
                          console.log('Image load error for:', brand.name, 'URL:', brand.image);
                          setImageErrors(prev => ({ ...prev, [brand.id]: true }));
                        }}
                        onLoad={() => console.log('Image loaded successfully for:', brand.name)}
                      />
                    ) : (
                      <Text style={styles.fallbackText}>{brand.name[0]}</Text>
                    )}
                  </View>
                  <Text style={styles.brandName}>{brand.name}</Text>
                  <Text style={styles.brandCategory}>{brand.category}</Text>
                  <View style={styles.pointsBadge}>
                    <Text style={styles.pointsText}>{brand.points}P</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* 브랜드 미션 상세 */}
          {selectedBrand && (
            <View style={styles.missionDetailCard}>
              <View style={styles.missionDetailHeader}>
                <View style={[styles.missionDetailIcon, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0' }]}>
                  {!imageErrors['detail-' + selectedBrand.id] ? (
                    <Image 
                      source={{ uri: selectedBrand.image }}
                      style={styles.brandLogo}
                      resizeMode="contain"
                      onError={() => setImageErrors(prev => ({ ...prev, ['detail-' + selectedBrand.id]: true }))}
                    />
                  ) : (
                    <Text style={styles.fallbackText}>{selectedBrand.name[0]}</Text>
                  )}
                </View>
                <View style={styles.missionDetailInfo}>
                  <Text style={styles.missionDetailTitle}>{selectedBrand.name} 미션</Text>
                  <Text style={styles.missionDetailCategory}>{selectedBrand.category}</Text>
                  <Text style={styles.missionDetailPoints}>{selectedBrand.points}P 획득 가능</Text>
                </View>
              </View>
              
                <View style={styles.missionDetailContent}>
                  <Text style={styles.missionDetailDescription}>
                    {getBrandMission(selectedBrand.id)}
                  </Text>
                
                <View style={styles.missionDetailReward}>
                  <Ionicons name="gift" size={20} color="#4A90E2" />
                  <Text style={styles.missionDetailRewardText}>
                    촬영 완료 시 {selectedBrand.points}P 지급
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* 촬영된 사진들 */}
          {selectedBrand && selectedBrandPhotos.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>촬영된 사진들</Text>
              <View style={styles.photosGrid}>
                {selectedBrandPhotos.map((photo, index) => (
                  <TouchableOpacity 
                    key={photo.id} 
                    style={styles.photoItem}
                    onPress={() => router.push(`/brand-review?id=${photo.id}&name=${photo.brand}&category=${photo.category}&photoId=${photo.id}` as any)}
                  >
                    <Image 
                      source={{ uri: photo.imageUri }} 
                      style={styles.photoImage}
                      resizeMode="cover"
                    />
                    <View style={styles.photoInfo}>
                      <Text style={styles.photoBrand}>{photo.brand}</Text>
                      <Text style={styles.photoCategory}>{photo.category}</Text>
                      <Text style={styles.photoDate}>
                        {photo.timestamp.toLocaleDateString()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* 촬영된 사진이 없을 때 안내 메시지 */}
          {selectedBrand && selectedBrandPhotos.length === 0 && (
            <View style={styles.noPhotosContainer}>
              <Ionicons name="camera-outline" size={48} color="#CCC" />
              <Text style={styles.noPhotosText}>아직 촬영된 사진이 없습니다</Text>
              <Text style={styles.noPhotosSubtext}>카메라로 촬영해보세요!</Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* 하단 버튼 */}
      <View style={styles.bottomContainer}>
        {showMissionDetail && selectedBrand ? (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.cameraButton, { backgroundColor: selectedBrand.color }]}
              onPress={handleCameraCapture}
            >
              <Ionicons name="camera" size={24} color="#FFFFFF" />
              <Text style={styles.cameraButtonText}>카메라로 촬영하기</Text>
            </TouchableOpacity>
          </View>
        ) : !showMissionDetail ? (
          <View style={styles.placeholderButton}>
            <Text style={styles.placeholderText}>브랜드를 선택해주세요</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  missionEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  missionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  missionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  missionReward: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rewardText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  brandCard: {
    width: (width - 64) / 2,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  selectedBrandCard: {
    borderWidth: 2,
    shadowOpacity: 0.15,
    elevation: 3,
  },
  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  brandLogo: {
    width: 40,
    height: 40,
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  brandName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  brandCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  pointsBadge: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pointsText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  guideCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  guideNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  guideNumberText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  guideText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  selectedBrandInfo: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedBrandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedBrandIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  selectedBrandEmoji: {
    fontSize: 28,
  },
  selectedBrandDetails: {
    flex: 1,
  },
  selectedBrandName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  selectedBrandCategory: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  selectedBrandPoints: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  buttonContainer: {
    gap: 12,
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  cameraButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  placeholderButton: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  photoItem: {
    width: (width - 64) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photoImage: {
    width: '100%',
    height: 120,
  },
  photoInfo: {
    padding: 12,
  },
  photoBrand: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  photoCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  photoDate: {
    fontSize: 10,
    color: '#999',
  },
  missionDetailCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  missionDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  missionDetailIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  missionDetailEmoji: {
    fontSize: 28,
  },
  missionDetailInfo: {
    flex: 1,
  },
  missionDetailTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  missionDetailCategory: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  missionDetailPoints: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  missionDetailContent: {
    gap: 16,
  },
  missionDetailDescription: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    textAlign: 'center',
    paddingVertical: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  missionDetailReward: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  missionDetailRewardText: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
  },
  noPhotosContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginTop: 20,
  },
  noPhotosText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
    fontWeight: '500',
  },
  noPhotosSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
