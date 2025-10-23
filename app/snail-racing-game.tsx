import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Dimensions,
    Easing,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

const { width, height } = Dimensions.get('window');

interface Snail {
  id: number;
  name: string;
  emoji: string;
  color: string;
  position: Animated.Value;
  speed: number;
  isFinished: boolean;
  finishTime?: number;
}

export default function SnailRacingGameScreen() {
  const [gameState, setGameState] = useState<'selecting' | 'countdown' | 'racing' | 'finished'>('selecting');
  const [selectedSnail, setSelectedSnail] = useState<Snail | null>(null);
  const [winner, setWinner] = useState<Snail | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [raceTime, setRaceTime] = useState(0);
  const [alertShown, setAlertShown] = useState(false);
  const finishRaceCalledRef = useRef(false);
  const { updatePoints } = usePoints();
  
  const raceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const raceTimeRef = useRef<NodeJS.Timeout | null>(null);

  const [snails, setSnails] = useState<Snail[]>([
    { id: 1, name: '빠른달팽이', emoji: '🐌', color: '#FF4444', position: new Animated.Value(0), speed: 0.8, isFinished: false },
    { id: 2, name: '귀여운달팽이', emoji: '🐌', color: '#00AA44', position: new Animated.Value(0), speed: 0.6, isFinished: false },
    { id: 3, name: '멋진달팽이', emoji: '🐌', color: '#4444FF', position: new Animated.Value(0), speed: 0.7, isFinished: false },
    { id: 4, name: '용감한달팽이', emoji: '🐌', color: '#FFAA00', position: new Animated.Value(0), speed: 0.9, isFinished: false },
  ]);

  useEffect(() => {
    return () => {
      if (raceTimerRef.current) {
        clearTimeout(raceTimerRef.current);
      }
      if (countdownTimerRef.current) {
        clearTimeout(countdownTimerRef.current);
      }
      if (raceTimeRef.current) {
        clearInterval(raceTimeRef.current);
      }
    };
  }, []);


  const selectSnail = (snail: Snail) => {
    setSelectedSnail(snail);
    startCountdown();
  };

  const startCountdown = () => {
    setGameState('countdown');
    setCountdown(3);
    
    // 카운트다운 사운드 효과 (진동)
    Vibration.vibrate(200);
    
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          // Go!!! 사운드 효과
          Vibration.vibrate([0, 100, 50, 100]);
          startRace();
          return 0;
        }
        // 카운트다운 사운드 효과
        Vibration.vibrate(100);
        return prev - 1;
      });
    }, 1000);
  };

  const startRace = async () => {
    setGameState('racing');
    setGameStarted(true);
    setRaceTime(0);

    // 경주 시작 사운드 효과 (진동)
    Vibration.vibrate([0, 200, 100, 200]);

    // 경주 시간 타이머 시작
    raceTimeRef.current = setInterval(() => {
      setRaceTime(prev => prev + 0.1);
    }, 100);

    // 달팽이들 애니메이션 시작 (실제 경주)
    const raceDistance = width - 120; // 결승선까지의 거리
    
    // 각 달팽이의 애니메이션 시작 (달팽이처럼 느리고 힘들게)
    snails.forEach(snail => {
      // 달팽이 속도에 따라 더 느리게 조정 (12-15초)
      const baseDuration = 12000 + (snail.speed * 3000); // 속도가 빠를수록 더 빨리
      const randomVariation = Math.random() * 3000; // 랜덤 변동
      const duration = baseDuration + randomVariation;
      
      // 달팽이처럼 힘들고 느린 움직임을 위한 easing
      Animated.timing(snail.position, {
        toValue: raceDistance,
        duration: duration,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1), // 천천히 시작해서 천천히 끝나는 곡선
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished && !snail.isFinished) {
          // 달팽이가 결승선에 도달했을 때
          handleSnailFinish(snail);
        }
      });
    });

    // 10초 후 강제 종료
    raceTimerRef.current = setTimeout(() => {
      if (gameState === 'racing') {
        // 가장 앞에 있는 달팽이를 승자로 결정
        const currentPositions = snails.map(snail => ({
          snail,
          position: (snail.position as any)._value
        }));
        const leadingSnail = currentPositions.reduce((prev, current) => 
          current.position > prev.position ? current : prev
        ).snail;
        
        setWinner(leadingSnail);
        finishRace();
      }
    }, 15000); // 15초 후 강제 종료
  };

  const handleSnailFinish = (finishedSnail: Snail) => {
    if (finishRaceCalledRef.current) return; // 이미 게임이 끝난 경우 중복 실행 방지
    
    const currentTime = raceTime;
    
    setSnails(prevSnails => 
      prevSnails.map(snail => 
        snail.id === finishedSnail.id 
          ? { ...snail, isFinished: true, finishTime: currentTime }
          : snail
      )
    );

    // 첫 번째로 결승선에 도달한 달팽이가 승자
    if (!winner) {
      setWinner(finishedSnail);
      
      // 결승선 진동 효과
      Vibration.vibrate([0, 300, 100, 300, 100, 300]);
      
      // 1초 후 결과 화면으로
      setTimeout(() => {
        finishRace();
      }, 1000);
    }
  };

  const finishRace = async () => {
    if (alertShown || finishRaceCalledRef.current) return; // 이미 알림이 표시된 경우 중복 실행 방지
    
    finishRaceCalledRef.current = true;
    setGameState('finished');
    setAlertShown(true);

    // 타이머 정리
    if (raceTimeRef.current) {
      clearInterval(raceTimeRef.current);
    }
    if (raceTimerRef.current) {
      clearTimeout(raceTimerRef.current);
    }
    
    // 내가 선택한 달팽이가 승리했는지 확인
    const isMySnailWinner = selectedSnail && winner && winner.id === selectedSnail.id;
    
    if (isMySnailWinner) {
      // 승리 포인트 지급
      updatePoints(100, '달팽이 레이싱 게임 승리', 'mission');
      
      // 승리 알림
      Alert.alert(
        '🎉 Win!! 100P 획득!!',
        `${winner?.name || '선택한 달팽이'}이(가) 승리했습니다!\n경주 시간: ${raceTime.toFixed(1)}초\n축하합니다! 100P가 지급되었습니다!`,
        [
          { text: '광고보고 한판더', onPress: () => setShowAd(true) },
          { text: '돌아가기', onPress: () => router.back() }
        ]
      );
    } else {
      // 패배 알림
      Alert.alert(
        '😢 아쉽네요!',
        `${winner?.name || '다른 달팽이'}이(가) 승리했습니다.\n경주 시간: ${raceTime.toFixed(1)}초\n다시 한번 도전해보세요!`,
        [
          { text: '광고보고 한판더', onPress: () => setShowAd(true) },
          { text: '돌아가기', onPress: () => router.back() }
        ]
      );
    }
  };

  const resetGame = () => {
    setGameState('selecting');
    setGameStarted(false);
    setWinner(null);
    setSelectedSnail(null);
    setCountdown(0);
    setRaceTime(0);
    setShowAd(false);
    setAlertShown(false);
    finishRaceCalledRef.current = false;
    
    // 달팽이 상태 초기화
    setSnails([
      { id: 1, name: '빠른달팽이', emoji: '🐌', color: '#FF4444', position: new Animated.Value(0), speed: 0.8, isFinished: false },
      { id: 2, name: '귀여운달팽이', emoji: '🐌', color: '#00AA44', position: new Animated.Value(0), speed: 0.6, isFinished: false },
      { id: 3, name: '멋진달팽이', emoji: '🐌', color: '#4444FF', position: new Animated.Value(0), speed: 0.7, isFinished: false },
      { id: 4, name: '용감한달팽이', emoji: '🐌', color: '#FFAA00', position: new Animated.Value(0), speed: 0.9, isFinished: false },
    ]);
  };

  const watchAd = () => {
    // 광고 시청 시뮬레이션 후 바로 게임 리셋
    Alert.alert(
      '광고 시청 완료!',
      '한 판 더 할 수 있습니다!',
      [
        { 
          text: '게임 시작', 
          onPress: () => {
            setShowAd(false);
            setTimeout(() => {
              resetGame();
            }, 100);
          }
        }
      ]
    );
  };

  const renderSnail = (snail: Snail, index: number) => {
    // 현재 위치 확인 (땀 흘리는 연출을 위해)
    const currentPosition = (snail.position as any)._value;
    const raceDistance = width - 120;
    const isNearFinish = currentPosition > raceDistance * 0.8; // 80% 이상 진행시
    
    return (
      <View key={snail.id} style={styles.snailContainer}>
        <View style={styles.snailInfo}>
          <Text style={[styles.snailEmoji, { color: snail.color }]}>
            {snail.emoji}
          </Text>
          <Text style={styles.snailName}>{snail.name}</Text>
        </View>
        
        <View style={styles.raceTrack}>
          <Animated.View
            style={[
              styles.snail,
              {
                transform: [{ translateX: snail.position }],
                backgroundColor: snail.color + '30', // 30% 투명도로 배경색 추가
                borderColor: snail.color,
                borderWidth: 2,
              }
            ]}
          >
            <Text style={[styles.snailEmojiInRace, { color: snail.color }]}>
              {snail.isFinished ? '🏆' : (isNearFinish ? '💦' : snail.emoji)}
            </Text>
            {snail.isFinished && (
              <View style={styles.finishEffect}>
                <Text style={styles.fireworks}>🎆</Text>
              </View>
            )}
          </Animated.View>
          
          <View style={styles.finishLine}>
            <Text style={styles.finishText}>🏁</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>달팽이 레이싱 게임</Text>
        <View style={styles.placeholder} />
      </View>

       {/* 게임 화면 */}
       <View style={styles.gameContainer}>
         {gameState === 'selecting' && (
           <View style={styles.selectingScreen}>
             <Text style={styles.gameTitle}>🐌 달팽이 레이싱 게임 🐌</Text>
             <Text style={styles.gameDescription}>
               귀여운 달팽이들 중에서{'\n'}
               승리할 달팽이를 선택해주세요!
             </Text>
             
             <View style={styles.snailSelection}>
               {snails.map((snail, index) => (
                 <TouchableOpacity
                   key={snail.id}
                   style={[
                     styles.snailCard,
                     selectedSnail?.id === snail.id && styles.selectedSnailCard
                   ]}
                   onPress={() => selectSnail(snail)}
                 >
                   <View style={[styles.snailAvatar, { backgroundColor: snail.color }]}>
                     <Text style={styles.snailEmojiLarge}>{snail.emoji}</Text>
                   </View>
                   <Text style={styles.snailName}>{snail.name}</Text>
                   <Text style={styles.snailSpeed}>속도: {snail.speed}</Text>
                 </TouchableOpacity>
               ))}
             </View>
           </View>
         )}

         {gameState === 'countdown' && (
           <View style={styles.countdownScreen}>
             <Text style={styles.countdownTitle}>Start!!!</Text>
             <Text style={styles.countdownNumber}>
               {countdown > 0 ? countdown : 'Go!!!'}
             </Text>
             {selectedSnail && (
               <View style={styles.selectedSnailInfo}>
                 <Text style={styles.selectedText}>선택한 달팽이:</Text>
                 <View style={styles.selectedSnailDisplay}>
                   <Text style={styles.selectedSnailEmoji}>{selectedSnail.emoji}</Text>
                   <Text style={styles.selectedSnailName}>{selectedSnail.name}</Text>
                 </View>
               </View>
             )}
           </View>
         )}

         {gameState === 'racing' && (
           <View style={styles.racingScreen}>
             <View style={styles.raceHeader}>
               <Text style={styles.racingTitle}>🏁 경주 중! 🏁</Text>
               <Text style={styles.raceTime}>경주 시간: {raceTime.toFixed(1)}초</Text>
               {selectedSnail && (
                 <Text style={styles.selectedSnailText}>
                   선택한 달팽이: {selectedSnail.emoji} {selectedSnail.name}
                 </Text>
               )}
             </View>
             
             <View style={styles.raceArea}>
               {snails.map((snail, index) => renderSnail(snail, index))}
             </View>
             
             <View style={styles.gameInfo}>
               <Text style={styles.infoText}>🏆 승리시 100P 지급!</Text>
               <Text style={styles.infoText}>⏰ 15초 안에 첫 번째로 결승선에 도달하는 달팽이가 승리!</Text>
               <Text style={styles.infoText}>🎯 선택한 달팽이가 승리하면 포인트 획득!</Text>
             </View>
           </View>
         )}

        {gameState === 'finished' && winner && (
          <View style={styles.finishedScreen}>
            <Text style={styles.winnerTitle}>🎉 경주 완료! 🎉</Text>
            <Text style={styles.winnerName}>
              {winner.emoji} {winner.name} 승리! {winner.emoji}
            </Text>
            
            <View style={styles.winnerInfo}>
              <Text style={styles.winnerText}>축하합니다!</Text>
              <Text style={styles.pointsText}>+100P 지급</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.adButton}
                onPress={watchAd}
              >
                <Ionicons name="tv" size={20} color="#FFFFFF" />
                <Text style={styles.adButtonText}>광고보고 한판더</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <Ionicons name="home" size={20} color="#FFFFFF" />
                <Text style={styles.backButtonText}>돌아가기</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#16213e',
    borderBottomWidth: 1,
    borderBottomColor: '#0f3460',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  gameContainer: {
    flex: 1,
    padding: 20,
  },
   selectingScreen: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
   },
   countdownScreen: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
   },
  gameTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  gameDescription: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
   snailSelection: {
     flexDirection: 'row',
     flexWrap: 'wrap',
     justifyContent: 'center',
     marginBottom: 40,
     gap: 15,
   },
   snailCard: {
     alignItems: 'center',
     padding: 20,
     backgroundColor: '#16213e',
     borderRadius: 15,
     minWidth: 120,
     borderWidth: 2,
     borderColor: 'transparent',
   },
   selectedSnailCard: {
     borderColor: '#FFD700',
     backgroundColor: '#1a2a3a',
   },
   snailAvatar: {
     width: 60,
     height: 60,
     borderRadius: 30,
     alignItems: 'center',
     justifyContent: 'center',
     marginBottom: 10,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.3,
     shadowRadius: 4,
     elevation: 3,
   },
   snailEmojiLarge: {
     fontSize: 30,
   },
   snailSpeed: {
     fontSize: 12,
     color: '#CCCCCC',
     marginTop: 5,
   },
   countdownTitle: {
     fontSize: 32,
     fontWeight: 'bold',
     color: '#FFD700',
     textAlign: 'center',
     marginBottom: 20,
   },
   countdownNumber: {
     fontSize: 80,
     fontWeight: 'bold',
     color: '#FF6B6B',
     textAlign: 'center',
     marginBottom: 40,
   },
   selectedSnailInfo: {
     alignItems: 'center',
   },
   selectedText: {
     fontSize: 16,
     color: '#CCCCCC',
     marginBottom: 10,
   },
   selectedSnailDisplay: {
     flexDirection: 'row',
     alignItems: 'center',
     backgroundColor: '#16213e',
     paddingHorizontal: 20,
     paddingVertical: 10,
     borderRadius: 20,
   },
   selectedSnailEmoji: {
     fontSize: 24,
     marginRight: 10,
   },
   selectedSnailName: {
     fontSize: 16,
     fontWeight: '600',
     color: '#FFFFFF',
   },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 10,
  },
   racingScreen: {
     flex: 1,
   },
   raceHeader: {
     alignItems: 'center',
     marginBottom: 20,
   },
   raceTime: {
     fontSize: 18,
     fontWeight: 'bold',
     color: '#FFD700',
     marginBottom: 10,
   },
   selectedSnailText: {
     fontSize: 16,
     color: '#4ECDC4',
     fontWeight: '600',
   },
  racingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  racingSubtitle: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: 30,
  },
  raceArea: {
    flex: 1,
    marginBottom: 20,
  },
  snailContainer: {
    marginBottom: 20,
  },
  snailInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  snailEmoji: {
    fontSize: 24,
    marginRight: 10,
  },
  snailName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  raceTrack: {
    height: 50,
    backgroundColor: '#16213e',
    borderRadius: 25,
    position: 'relative',
    overflow: 'hidden',
  },
  snail: {
    position: 'absolute',
    left: 10,
    top: 5,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  snailEmojiInRace: {
    fontSize: 20,
  },
  finishEffect: {
    position: 'absolute',
    top: -10,
    right: -10,
  },
  fireworks: {
    fontSize: 16,
  },
  finishLine: {
    position: 'absolute',
    right: 10,
    top: 5,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishText: {
    fontSize: 20,
  },
  gameInfo: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 5,
  },
  finishedScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  winnerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 20,
  },
  winnerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  winnerInfo: {
    alignItems: 'center',
    marginBottom: 40,
  },
  winnerText: {
    fontSize: 18,
    color: '#CCCCCC',
    marginBottom: 10,
  },
  pointsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  adButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  adButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});
