import React, { createContext, ReactNode, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ActivityRecord {
  id: string;
  type: 'photo' | 'review' | 'mission' | 'event' | 'ad';
  title: string;
  points: number;
  timestamp: number;
  icon: string;
}

interface PointContextType {
  currentPoints: number;
  naverPayPoints: number;
  convertedPoints: number;
  remainingPoints: number;
  completedMissions: string[];
  brandProfileCompleted: boolean;
  brandAdvertiserCompleted: boolean;
  brandProfileData: any;
  brandAdvertiserData: any;
  completedReviews: { [key: string]: any }; // photoId -> review data
  recentActivities: ActivityRecord[];
  updatePoints: (newPoints: number, activityTitle?: string, activityType?: ActivityRecord['type']) => void;
  convertPoints: (convertAmount: number) => void;
  resetConversion: () => void;
  completeMission: (missionId: string) => void;
  completeBrandProfile: () => void;
  completeBrandAdvertiser: () => void;
  setBrandProfileData: (data: any) => void;
  setBrandAdvertiserData: (data: any) => void;
  completeReview: (photoId: string, reviewData: any) => void;
  getReviewData: (photoId: string) => any;
  getRecentActivities: (limit?: number) => ActivityRecord[];
}

const PointContext = createContext<PointContextType | undefined>(undefined);

interface PointProviderProps { children: ReactNode }

const STORAGE_KEYS = {
  CURRENT_POINTS: '@brandmoa_current_points',
  NAVER_PAY_POINTS: '@brandmoa_naver_pay_points',
  CONVERTED_POINTS: '@brandmoa_converted_points',
  REMAINING_POINTS: '@brandmoa_remaining_points',
  COMPLETED_MISSIONS: '@brandmoa_completed_missions',
  BRAND_PROFILE_COMPLETED: '@brandmoa_brand_profile_completed',
  BRAND_ADVERTISER_COMPLETED: '@brandmoa_brand_advertiser_completed',
  BRAND_PROFILE_DATA: '@brandmoa_brand_profile_data',
  BRAND_ADVERTISER_DATA: '@brandmoa_brand_advertiser_data',
  COMPLETED_REVIEWS: '@brandmoa_completed_reviews',
  RECENT_ACTIVITIES: '@brandmoa_recent_activities',
};

export function PointProvider({ children }: PointProviderProps) {
  const [currentPoints, setCurrentPoints] = useState(4950);
  const [naverPayPoints, setNaverPayPoints] = useState(0);
  const [convertedPoints, setConvertedPoints] = useState(0);
  const [remainingPoints, setRemainingPoints] = useState(4950);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [brandProfileCompleted, setBrandProfileCompleted] = useState(false);
  const [brandAdvertiserCompleted, setBrandAdvertiserCompleted] = useState(false);
  const [brandProfileData, setBrandProfileDataState] = useState<any>(null);
  const [brandAdvertiserData, setBrandAdvertiserDataState] = useState<any>(null);
  const [completedReviews, setCompletedReviews] = useState<{ [key: string]: any }>({});
  const [recentActivities, setRecentActivities] = useState<ActivityRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 초기 데이터 로드
  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          savedCurrentPoints,
          savedNaverPayPoints,
          savedConvertedPoints,
          savedRemainingPoints,
          savedCompletedMissions,
          savedBrandProfileCompleted,
          savedBrandAdvertiserCompleted,
          savedBrandProfileData,
          savedBrandAdvertiserData,
          savedCompletedReviews,
          savedRecentActivities,
        ] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.CURRENT_POINTS),
          AsyncStorage.getItem(STORAGE_KEYS.NAVER_PAY_POINTS),
          AsyncStorage.getItem(STORAGE_KEYS.CONVERTED_POINTS),
          AsyncStorage.getItem(STORAGE_KEYS.REMAINING_POINTS),
          AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_MISSIONS),
          AsyncStorage.getItem(STORAGE_KEYS.BRAND_PROFILE_COMPLETED),
          AsyncStorage.getItem(STORAGE_KEYS.BRAND_ADVERTISER_COMPLETED),
          AsyncStorage.getItem(STORAGE_KEYS.BRAND_PROFILE_DATA),
          AsyncStorage.getItem(STORAGE_KEYS.BRAND_ADVERTISER_DATA),
          AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_REVIEWS),
          AsyncStorage.getItem(STORAGE_KEYS.RECENT_ACTIVITIES),
        ]);

        if (savedCurrentPoints !== null) setCurrentPoints(JSON.parse(savedCurrentPoints));
        if (savedNaverPayPoints !== null) setNaverPayPoints(JSON.parse(savedNaverPayPoints));
        if (savedConvertedPoints !== null) setConvertedPoints(JSON.parse(savedConvertedPoints));
        if (savedRemainingPoints !== null) setRemainingPoints(JSON.parse(savedRemainingPoints));
        if (savedCompletedMissions !== null) setCompletedMissions(JSON.parse(savedCompletedMissions));
        if (savedBrandProfileCompleted !== null) setBrandProfileCompleted(JSON.parse(savedBrandProfileCompleted));
        if (savedBrandAdvertiserCompleted !== null) setBrandAdvertiserCompleted(JSON.parse(savedBrandAdvertiserCompleted));
        if (savedBrandProfileData !== null) setBrandProfileDataState(JSON.parse(savedBrandProfileData));
        if (savedBrandAdvertiserData !== null) setBrandAdvertiserDataState(JSON.parse(savedBrandAdvertiserData));
        if (savedCompletedReviews !== null) setCompletedReviews(JSON.parse(savedCompletedReviews));
        if (savedRecentActivities !== null) {
          const activities = JSON.parse(savedRecentActivities);
          setRecentActivities(activities);
          console.log('✅ 활동 기록 로드:', { 개수: activities.length, 최근3개: activities.slice(0, 3).map((a: ActivityRecord) => a.title) });
        }

        setIsLoaded(true);
        console.log('✅ 포인트 데이터 로드 완료:', { currentPoints: savedCurrentPoints ? JSON.parse(savedCurrentPoints) : 4950 });
      } catch (error) {
        console.error('❌ 포인트 데이터 로드 오류:', error);
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  // 데이터 변경 시 AsyncStorage에 저장
  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.CURRENT_POINTS, JSON.stringify(currentPoints));
      AsyncStorage.setItem(STORAGE_KEYS.REMAINING_POINTS, JSON.stringify(currentPoints));
    }
  }, [currentPoints, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.NAVER_PAY_POINTS, JSON.stringify(naverPayPoints));
    }
  }, [naverPayPoints, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.CONVERTED_POINTS, JSON.stringify(convertedPoints));
    }
  }, [convertedPoints, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_MISSIONS, JSON.stringify(completedMissions));
    }
  }, [completedMissions, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.BRAND_PROFILE_COMPLETED, JSON.stringify(brandProfileCompleted));
    }
  }, [brandProfileCompleted, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.BRAND_ADVERTISER_COMPLETED, JSON.stringify(brandAdvertiserCompleted));
    }
  }, [brandAdvertiserCompleted, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.BRAND_PROFILE_DATA, JSON.stringify(brandProfileData));
    }
  }, [brandProfileData, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.BRAND_ADVERTISER_DATA, JSON.stringify(brandAdvertiserData));
    }
  }, [brandAdvertiserData, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_REVIEWS, JSON.stringify(completedReviews));
    }
  }, [completedReviews, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEYS.RECENT_ACTIVITIES, JSON.stringify(recentActivities));
    }
  }, [recentActivities, isLoaded]);

  const addActivity = (title: string, points: number, type: ActivityRecord['type']) => {
    const iconMap: Record<ActivityRecord['type'], string> = {
      photo: 'camera',
      review: 'star',
      mission: 'checkmark-circle',
      event: 'heart',
      ad: 'play-circle',
    };

    const newActivity: ActivityRecord = {
      id: Date.now().toString(),
      type,
      title,
      points,
      timestamp: Date.now(),
      icon: iconMap[type],
    };

    setRecentActivities(prev => {
      const updated = [newActivity, ...prev].slice(0, 100);
      console.log('📌 활동 추가됨:', { 
        제목: title, 
        포인트: points, 
        타입: type,
        총개수: updated.length 
      });
      return updated;
    });
  };

  const updatePoints = (pointsToAdd: number, activityTitle?: string, activityType: ActivityRecord['type'] = 'mission') => {
    const newTotal = currentPoints + pointsToAdd;
    setCurrentPoints(newTotal);
    setRemainingPoints(newTotal);
    
    // 활동 기록 추가 (0포인트 활동도 기록)
    if (activityTitle) {
      addActivity(activityTitle, pointsToAdd, activityType);
      console.log('📝 활동 기록 추가:', { 제목: activityTitle, 포인트: pointsToAdd, 타입: activityType });
    } else {
      console.log('⚠️ 활동 제목 없음 - 기록 생략');
    }
    
    console.log('✅ 포인트 업데이트:', { 이전: currentPoints, 추가: pointsToAdd, 합계: newTotal });
  };
  const convertPoints = (convertAmount: number) => {
    if (convertAmount > currentPoints) throw new Error('보유 포인트가 부족합니다.');
    const newRemainingPoints = currentPoints - convertAmount;
    const newNaverPayPoints = naverPayPoints + convertAmount;
    setRemainingPoints(newRemainingPoints);
    setNaverPayPoints(newNaverPayPoints);
    setConvertedPoints(convertAmount);
    setCurrentPoints(newRemainingPoints);
  };
  const resetConversion = () => { setConvertedPoints(0); setRemainingPoints(currentPoints); };
  const completeMission = (missionId: string) => { if (!completedMissions.includes(missionId)) setCompletedMissions(prev => [...prev, missionId]); };
  const completeBrandProfile = () => setBrandProfileCompleted(true);
  const completeBrandAdvertiser = () => setBrandAdvertiserCompleted(true);
  const setBrandProfileData = (data: any) => setBrandProfileDataState(data);
  const setBrandAdvertiserData = (data: any) => setBrandAdvertiserDataState(data);
  const completeReview = (photoId: string, reviewData: any) => {
    setCompletedReviews(prev => ({ ...prev, [photoId]: reviewData }));
    // 리뷰 완료 시 포인트 추가 및 활동 기록
    updatePoints(100, '브랜드 평가 작성', 'review');
  };
  const getReviewData = (photoId: string) => completedReviews[photoId] || null;
  const getRecentActivities = (limit: number = 10) => recentActivities.slice(0, limit);

  const value = { 
    currentPoints, 
    naverPayPoints, 
    convertedPoints, 
    remainingPoints, 
    completedMissions, 
    brandProfileCompleted, 
    brandAdvertiserCompleted, 
    brandProfileData, 
    brandAdvertiserData, 
    completedReviews, 
    recentActivities,
    updatePoints, 
    convertPoints, 
    resetConversion, 
    completeMission, 
    completeBrandProfile, 
    completeBrandAdvertiser, 
    setBrandProfileData, 
    setBrandAdvertiserData, 
    completeReview, 
    getReviewData,
    getRecentActivities,
  };

  return (
    <PointContext.Provider value={value}>
      {children}
    </PointContext.Provider>
  );
}

export function usePoints() {
  const context = useContext(PointContext);
  if (context === undefined) throw new Error('usePoints must be used within a PointProvider');
  return context;
}

export default PointContext;


