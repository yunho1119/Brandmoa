import React, { createContext, ReactNode, useContext, useState } from 'react';
import { ProductAnalysisResult } from '../../lib/services/aiAnalysisService';

interface ProductPhoto {
  id: string;
  imageUri: string;
  analysisResult: ProductAnalysisResult;
  timestamp: Date;
  brand: string;
  category: string;
}

interface ProductContextType {
  productPhotos: ProductPhoto[];
  addProductPhoto: (photo: Omit<ProductPhoto, 'id' | 'timestamp'>) => void;
  getPhotosByBrand: (brand: string) => ProductPhoto[];
  getPhotosByCategory: (category: string) => ProductPhoto[];
  getRecentPhotos: (limit?: number) => ProductPhoto[];
  getAnalysisSummary: () => {
    totalPhotos: number;
    categories: { [key: string]: number };
    brands: { [key: string]: number };
    averageConfidence: number;
    sentimentTrend: {
      positive: number;
      negative: number;
      neutral: number;
    };
  };
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [productPhotos, setProductPhotos] = useState<ProductPhoto[]>([]);

  const addProductPhoto = (photo: Omit<ProductPhoto, 'id' | 'timestamp'>) => {
    const newPhoto: ProductPhoto = {
      ...photo,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setProductPhotos(prev => [newPhoto, ...prev]);
    console.log('📸 제품 사진 추가됨:', newPhoto.brand, newPhoto.category);
  };

  const getPhotosByBrand = (brand: string) => {
    return productPhotos.filter(photo => 
      photo.brand.toLowerCase().includes(brand.toLowerCase())
    );
  };

  const getPhotosByCategory = (category: string) => {
    return productPhotos.filter(photo => 
      photo.category.toLowerCase().includes(category.toLowerCase())
    );
  };

  const getRecentPhotos = (limit: number = 10) => {
    return productPhotos
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  };

  const getAnalysisSummary = () => {
    if (productPhotos.length === 0) {
      return {
        totalPhotos: 0,
        categories: {},
        brands: {},
        averageConfidence: 0,
        sentimentTrend: { positive: 0, negative: 0, neutral: 0 },
      };
    }

    const categories: { [key: string]: number } = {};
    const brands: { [key: string]: number } = {};
    let totalConfidence = 0;
    let totalSentiment = { positive: 0, negative: 0, neutral: 0 };

    productPhotos.forEach(photo => {
      categories[photo.category] = (categories[photo.category] || 0) + 1;
      brands[photo.brand] = (brands[photo.brand] || 0) + 1;
      totalConfidence += photo.analysisResult.confidence;
      totalSentiment.positive += photo.analysisResult.sentiment.positive;
      totalSentiment.negative += photo.analysisResult.sentiment.negative;
      totalSentiment.neutral += photo.analysisResult.sentiment.neutral;
    });

    const photoCount = productPhotos.length;

    return {
      totalPhotos: photoCount,
      categories,
      brands,
      averageConfidence: totalConfidence / photoCount,
      sentimentTrend: {
        positive: totalSentiment.positive / photoCount,
        negative: totalSentiment.negative / photoCount,
        neutral: totalSentiment.neutral / photoCount,
      },
    };
  };

  const value: ProductContextType = {
    productPhotos,
    addProductPhoto,
    getPhotosByBrand,
    getPhotosByCategory,
    getRecentPhotos,
    getAnalysisSummary,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;


