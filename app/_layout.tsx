import { Stack } from "expo-router";
import React, { useEffect } from 'react';
import { PointProvider } from "./_contexts/PointContext";
import { ProductProvider } from "./_contexts/ProductContext";
import { initDb, CapturesRepo } from '../lib/db/sqlite';

import "./global.css";

export default function RootLayout() {
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // DB 초기화
        await initDb();
        console.log('✅ DB 초기화 완료');
        
        // 시뮬레이션 데이터 정리 (코카콜라, 배달의민족, 롯데마트, 쿠팡이츠, 칠성사이다)
        await CapturesRepo.removeSimulationData();
        await CapturesRepo.removeByBrandNames([
          '코카콜라', '배달의민족', '배달의 민족', '롯데마트', '쿠팡이츠', '칠성사이다'
        ]);
        console.log('✅ 시뮬레이션 데이터 정리 완료');
      } catch (e) {
        console.error('DB 초기화 오류:', e);
      }
    };
    
    initializeApp();
  }, []);
  return (
    <PointProvider>
      <ProductProvider>
        <Stack>
          <Stack.Screen name="index" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="signup/register" options={{ title: '회원가입' }} />
          <Stack.Screen name="brand-typing-game" options={{ title: '브랜드 타자게임' }} />
        </Stack>
      </ProductProvider>
    </PointProvider>
  );
}
