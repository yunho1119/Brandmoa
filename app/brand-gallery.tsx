import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from 'react-native';
import { useCallback, useEffect } from 'react';
import { useFocusEffect } from 'expo-router';
import { CapturesRepo, CaptureRow } from '../lib/db/sqlite';
import { moveToTrash, restoreFromTrash } from '../lib/db/storage';

const { width } = Dimensions.get('window');
const itemWidth = (width - 60) / 2; // 2열 그리드, 여백 고려

export default function BrandGalleryScreen() {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [captures, setCaptures] = useState<CaptureRow[]>([]);
  const [undoData, setUndoData] = useState<{ ids: Array<number>, trashUris: Array<string>, originalUris: Array<string> } | null>(null);
  const [showUndo, setShowUndo] = useState(false);

  // DB에서 캡처 로드 (앱 재시작 후에도 유지)
  const loadCaptures = useCallback(async () => {
    try {
      const rows = await CapturesRepo.listRecent(500);
      // 시뮬레이션 데이터 필터링 (simulation:// 제외)
      const realCaptures = rows.filter(r => !r.uri.startsWith('simulation://'));
      setCaptures(realCaptures);
    } catch (e) {
      console.warn('갤러리 캡처 로드 오류:', e);
    }
  }, []);

  useEffect(() => {
    loadCaptures();
  }, [loadCaptures]);

  useFocusEffect(
    useCallback(() => {
      loadCaptures();
    }, [loadCaptures])
  );

  // DB + 메모리(productPhotos) 모두 고려하여 그룹화
  const unifiedItems: Array<{
    id: string;
    name: string;
    category: string | undefined;
    imageUrl: string;
    description: string | undefined;
    bgColor: string;
    photoCount: number;
    latestPhoto: string;
    allPhotos: Array<{ id: number | string; imageUri: string; description?: string; timestamp?: number }>;
  }> = [];

  // DB 캡처만 사용 (단일 source of truth)
  captures.forEach((c) => {
    const brand = c.brand || '기타';
    const existing = unifiedItems.find(b => b.name === brand);
    if (existing) {
      existing.photoCount += 1;
      existing.latestPhoto = c.uri;
      existing.allPhotos.push({ id: c.id || `${c.uri}-${c.createdAt}`, imageUri: c.uri, description: c.productName, timestamp: c.createdAt });
    } else {
      unifiedItems.push({
        id: brand,
        name: brand,
        category: c.category,
        imageUrl: c.uri,
        description: c.productName,
        bgColor: '#4A90E2',
        photoCount: 1,
        latestPhoto: c.uri,
        allPhotos: [{ id: c.id || `${c.uri}-${c.createdAt}`, imageUri: c.uri, description: c.productName, timestamp: c.createdAt }],
      });
    }
  });

  const capturedBrands = unifiedItems;

  // 갤러리에서는 삭제 기능 제거 (브랜드 평가 화면에서만 삭제)

  // 선택 모드/삭제 UI 제거

  const categories: string[] = ['전체', ...Array.from(new Set(capturedBrands.map(brand => brand.category || '기타')))] as string[];

  const filteredBrands = selectedCategory === '전체'
    ? capturedBrands
    : capturedBrands.filter(brand => (brand.category || '기타') === selectedCategory);

  // 촬영한 사진이 없을 때 표시할 메시지
  if (capturedBrands.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>내가 찍은 브랜드</Text>
          <TouchableOpacity 
            style={styles.cameraButton}
            onPress={() => router.push('/camera' as any)}
          >
            <Ionicons name="camera" size={24} color="#FF6B00" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.emptyContainer}>
          <Ionicons name="camera-outline" size={80} color="#CCC" />
          <Text style={styles.emptyTitle}>아직 촬영한 브랜드가 없습니다</Text>
          <Text style={styles.emptyDescription}>브랜드 제품을 촬영해보세요!</Text>
          <TouchableOpacity 
            style={styles.emptyButton}
            onPress={() => router.push('/camera' as any)}
          >
            <Ionicons name="camera" size={20} color="#FFFFFF" />
            <Text style={styles.emptyButtonText}>첫 브랜드 촬영하기</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
        <Text style={styles.headerTitle}>내가 찍은 브랜드</Text>
        <TouchableOpacity 
          style={styles.cameraButton}
          onPress={() => router.push('/camera' as any)}
        >
          <Ionicons name="camera" size={24} color="#FF6B00" />
        </TouchableOpacity>
      </View>

      {/* 카테고리 필터 */}
      <View style={styles.categoryContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScrollContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.selectedCategoryText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {/* 선택/삭제 기능 제거 */}
      </View>

      {/* 브랜드 갤러리 */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.galleryContainer}>
          <View style={styles.galleryHeader}>
            <Text style={styles.galleryTitle}>
              {selectedCategory === '전체' ? '전체' : selectedCategory} 브랜드
            </Text>
            <Text style={styles.brandCount}>
              {filteredBrands.length}개
            </Text>
          </View>

          <View style={styles.brandGrid}>
            {filteredBrands.map((brand) => (
              <View key={brand.id} style={styles.brandCard}>
                <View style={[styles.brandImageContainer, { backgroundColor: brand.bgColor }]}>
                  <Image 
                    source={{ uri: brand.imageUrl }} 
                    style={styles.brandImage}
                    resizeMode="cover"
                  />
                  <View style={styles.brandNameOverlay}>
                    <Text style={styles.brandNameOverlayText}>{brand.name}</Text>
                  </View>
                </View>
                <View style={styles.brandInfo}>
                  <Text style={styles.brandName}>{brand.name}</Text>
                  <Text style={styles.brandDescription}>{brand.description}</Text>
                  <View style={styles.brandMeta}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{brand.category}</Text>
                    </View>
                    <Text style={styles.captureDate}>{brand.photoCount}장</Text>
                  </View>
                </View>
                
                {/* 각 브랜드의 모든 사진 표시 */}
                <View style={styles.photosContainer}>
                  {brand.allPhotos.map((photo: any) => (
                    <View key={photo.id} style={styles.photoItemWrap}>
                      <TouchableOpacity 
                        style={styles.photoItem}
                        onPress={() => router.push(`/brand-review?id=${photo.id}&name=${brand.name}&category=${brand.category}&photoId=${photo.id}`)}
                      >
                        <Image 
                          source={{ uri: photo.imageUri }} 
                          style={styles.photoThumb}
                          resizeMode="cover"
                        />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 갤러리에서는 삭제 모달 제거 (삭제는 리뷰 화면에서만) */}

      {/* 하단 액션 버튼 */}
      <View style={styles.bottomActions}>
        <TouchableOpacity 
          style={styles.addBrandButton}
          onPress={() => router.push('/camera' as any)}
        >
          <Ionicons name="camera" size={24} color="#FFFFFF" />
          <Text style={styles.addBrandText}>새 브랜드 촬영</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cameraButton: {
    padding: 8,
  },
  categoryContainer: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  categoryScrollContent: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  selectedCategoryButton: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  galleryContainer: {
    padding: 20,
  },
  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  galleryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  brandCount: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionsRow: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  selectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },
  selectBtnText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#E53935',
  },
  deleteBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  cancelBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },
  cancelBtnText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '600',
  },
  photoSelected: {
    borderWidth: 2,
    borderColor: '#4A90E2',
  },
  selectOverlay: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(74,144,226,0.15)'
  },
  selectOverlayOn: {
    backgroundColor: 'rgba(74,144,226,0.35)'
  },
  brandCard: {
    width: itemWidth,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
     brandImageContainer: {
     height: 140,
     backgroundColor: '#F8F9FA',
     overflow: 'hidden',
   },
   brandImage: {
     width: '100%',
     height: '100%',
   },
   brandNameOverlay: {
     position: 'absolute',
     bottom: 0,
     left: 0,
     right: 0,
     backgroundColor: 'rgba(0,0,0,0.7)',
     paddingVertical: 4,
     paddingHorizontal: 8,
   },
   brandNameOverlayText: {
     color: '#FFFFFF',
     fontSize: 12,
     fontWeight: '600',
     textAlign: 'center',
   },
  brandInfo: {
    padding: 12,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  brandDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  brandMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 10,
    color: '#1976D2',
    fontWeight: '500',
  },
  captureDate: {
    fontSize: 10,
    color: '#999',
  },
  photosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
    paddingHorizontal: 12,
  },
  photoItem: {
    width: 60,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
  },
  photoItemWrap: {
    position: 'relative',
    width: 60,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
  },
  photoThumb: {
    width: '100%',
    height: '100%',
  },
  trashBtn: {
    position: 'absolute',
    right: 2,
    top: 2,
    backgroundColor: 'rgba(0,0,0,0.55)',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomActions: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  addBrandButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF6B00',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  addBrandText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  modalCancel: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  modalCancelText: {
    color: '#333',
    fontWeight: '600',
  },
  modalDelete: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#E53935',
  },
  modalDeleteText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});

