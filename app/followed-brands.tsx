import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FollowedBrandsScreen() {
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({});
  
  const brands = [
    { id: 1, name: 'Nike', category: '스포츠', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/2560px-Logo_NIKE.svg.png' },
    { id: 2, name: 'Adidas', category: '스포츠', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png' },
    { id: 3, name: 'Under Armour', category: '스포츠', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Under_Armour_logo.svg/2560px-Under_Armour_logo.svg.png' },

    { id: 4, name: 'Starbucks', category: '카페/푸드', logoUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png' },
    { id: 5, name: 'Twosome', category: '카페/푸드', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Twosome_Place_logo.svg/2560px-Twosome_Place_logo.svg.png' },
    { id: 6, name: 'McDonald\'s', category: '카페/푸드', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/2339px-McDonald%27s_Golden_Arches.svg.png' },

    { id: 7, name: 'Apple', category: '전자/테크', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/512px-Apple_logo_black.svg.png' },
    { id: 8, name: 'Samsung', category: '전자/테크', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/512px-Samsung_Logo.svg.png' },
    { id: 9, name: 'Sony', category: '전자/테크', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/512px-Sony_logo.svg.png' },

    { id: 10, name: 'ZARA', category: '패션/뷰티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Zara_Logo.svg/2560px-Zara_Logo.svg.png' },
    { id: 11, name: 'UNIQLO', category: '패션/뷰티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/UNIQLO_logo.svg/2560px-UNIQLO_logo.svg.png' },
    { id: 12, name: 'Chanel', category: '패션/뷰티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Chanel_logo.svg/2560px-Chanel_logo.svg.png' },

    { id: 13, name: 'BMW', category: '모빌리티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/512px-BMW.svg.png' },
    { id: 14, name: 'Tesla', category: '모빌리티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tesla_T_symbol.svg/512px-Tesla_T_symbol.svg.png' },
    { id: 15, name: 'Hyundai', category: '모빌리티', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Hyundai_Motor_Company_logo.svg/512px-Hyundai_Motor_Company_logo.svg.png' },
  ] as const;

  // 카테고리 정렬 및 그룹화
  const groups = brands
    .reduce<Record<string, typeof brands>>((acc, brand) => {
      if (!acc[brand.category]) acc[brand.category] = [];
      acc[brand.category].push(brand);
      return acc;
    }, {});

  const BrandItem = ({ brand, onPress }: { brand: any, onPress: () => void }) => {
    const [imageError, setImageError] = useState(false);
    
    return (
      <TouchableOpacity style={styles.gridItem} onPress={onPress}>
        <View style={styles.gridAvatar}>
          {!imageError ? (
            <Image 
              source={{ uri: brand.logoUrl }} 
              style={styles.logoImage}
              resizeMode="contain"
              onError={() => {
                console.log('Image load error for:', brand.name);
                setImageError(true);
              }}
              onLoad={() => console.log('Image loaded successfully for:', brand.name)}
            />
          ) : (
            <Text style={styles.fallbackText}>{brand.name[0]}</Text>
          )}
        </View>
        <Text style={styles.gridName} numberOfLines={1}>{brand.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>팔로우한 브랜드</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {Object.entries(groups).map(([category, categoryBrands]) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            <View style={styles.grid}>
              {categoryBrands.map((brand) => (
                <BrandItem
                  key={brand.id}
                  brand={brand}
                  onPress={() => router.push({ pathname: '/brand-detail', params: { brand: brand.name } } as any)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  gridAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    overflow: 'hidden',
  },
  logoImage: {
    width: 50,
    height: 50,
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  gridName: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});