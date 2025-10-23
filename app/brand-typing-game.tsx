import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Dimensions,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

const { width, height } = Dimensions.get('window');

interface BrandData {
  name: string;
  emoji: string;
  logoUrl: string;
  backgroundUrl: string;
  keywords: string[];
}

interface FallingWord {
  id: string;
  text: string;
  x: number;
  y: number;
  isSpecial?: boolean;
}

const brandData: { [key: string]: BrandData } = {
  "Starbucks": {
    name: "스타벅스",
    emoji: "☕",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["아메리카노", "카페라떼", "카푸치노", "콜드브루", "자바칩", "돌체라떼", "텀블러", "머그컵", "원두", "사이렌오더", "프라푸치노", "블론드", "에스프레소", "마키아토", "모카", "할인쿠폰", "무료음료", "리워드"]
  },
  "Nike": {
    name: "나이키",
    emoji: "👟",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/2560px-Logo_NIKE.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["에어맥스", "에어포스", "조던", "러닝화", "트레이닝", "Dri-FIT", "테크팩", "스포츠웨어", "Swoosh", "운동화", "ACG", "줌에어", "플라이니트", "베이퍼맥스", "킬샷", "할인쿠폰", "무료배송", "리워드"]
  },
  "Adidas": {
    name: "아디다스",
    emoji: "👕",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/1661471/pexels-photo-1661471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["슈퍼스타", "스탠스미스", "울트라부스트", "NMD", "트레이닝복", "레깅스", "삼선", "운동복", "Yeezy", "가젤", "테렉스", "포럼", "부스트폼", "오즈위고", "삼바"]
  },
  "McDonalds": {
    name: "맥도날드",
    emoji: "🍔",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/2339px-McDonald%27s_Golden_Arches.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/2702674/pexels-photo-2702674.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["빅맥", "상하이버거", "맥너겟", "후렌치후라이", "해피밀", "맥플러리", "쿼터파운더", "드라이브스루", "맥모닝", "더블치즈버거", "베이컨토마토디럭스", "필레오피쉬", "아이스크림콘", "맥카페", "할인쿠폰", "무료음료", "리워드"]
  },
  "Apple": {
    name: "애플",
    emoji: "📱",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1920px-Apple_logo_black.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/39284/macbook-apple-imac-computer-39284.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["아이폰", "아이패드", "맥북", "애플워치", "에어팟", "앱스토어", "iOS", "macOS", "실리콘", "프로", "에어", "미니", "사파리", "아이클라우드", "페이스아이디"]
  },
  "Chanel": {
    name: "샤넬",
    emoji: "💄",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Chanel_logo.svg/2560px-Chanel_logo.svg.png",
    backgroundUrl: "https://images.pexels.com/photos/949586/pexels-photo-949586.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    keywords: ["넘버5", "클래식플랩", "J12", "코코샤넬", "트위드자켓", "보이백", "가브리엘", "루쥬알뤼르", "르블랑", "블루드샤넬", "오뜨꾸뛰르", "레베쥬", "샹스", "깜봉"]
  }
};

export default function BrandTypingGameScreen() {
  const { updatePoints } = usePoints() || { updatePoints: () => {} };
  const [showBrandSelection, setShowBrandSelection] = useState(true);
  const [currentBrand, setCurrentBrand] = useState<BrandData | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(5);
  const [fallingWords, setFallingWords] = useState<FallingWord[]>([]);
  const [inputText, setInputText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [showPointsPopup, setShowPointsPopup] = useState(false);
  const [showEventBanner, setShowEventBanner] = useState(false);
  const [eventText, setEventText] = useState('');
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [gameTime, setGameTime] = useState(0);
  const [wordsTyped, setWordsTyped] = useState(0);
  
  const gameIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
      if (spawnIntervalRef.current) clearTimeout(spawnIntervalRef.current);
      if (timeIntervalRef.current) clearInterval(timeIntervalRef.current);
    };
  }, []);

  const selectBrand = (brandKey: string) => {
    const brand = brandData[brandKey];
    if (!brand) return;
    
    setCurrentBrand(brand);
    setShowBrandSelection(false);
    // 게임 시작은 "게임 시작하기" 버튼을 눌러야 함
  };

  const startGame = (brand: BrandData) => {
    // 기존 타이머 정리
    if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
    if (spawnIntervalRef.current) clearTimeout(spawnIntervalRef.current);
    if (timeIntervalRef.current) clearInterval(timeIntervalRef.current);
    
    // 게임 상태 초기화
    setScore(0);
    setLives(5);
    setInputText('');
    setShowGameOver(false);
    setShowPointsPopup(false);
    setIsPlaying(true);
    setGameTime(0);
    setWordsTyped(0);
    setFallingWords([]);

    // 이벤트 배너 노출: 브랜드 관련 특별 키워드 공지
    const specials = brand.keywords.filter(k => (
      k.includes('쿠폰') || k.includes('무료') || k.includes('리워드') || k.includes('할인')
    ));
    const chosen = specials.length > 0 
      ? specials[Math.floor(Math.random() * specials.length)]
      : brand.keywords[Math.floor(Math.random() * brand.keywords.length)];
    setEventText(`이벤트: "${chosen}" 입력 시 보너스 포인트!`);
    setShowEventBanner(true);
    setTimeout(() => setShowEventBanner(false), 4000);

    // 첫 번째 단어 즉시 생성 (state 업데이트 직후 안전 실행)
    setTimeout(() => {
      spawnNewWord(brand);
    }, 0);

    // 게임 루프 시작 (단어 이동)
    gameIntervalRef.current = setInterval(() => {
      setFallingWords(prev => {
        // 먼저 단어들을 이동시키고
        const movedWords = prev.map(word => ({
          ...word,
          y: word.y + 1.2
        }));
        
        // 화면 밖으로 나간 단어들 찾기
        const lostWords = movedWords.filter(word => word.y >= 200);
        
        // 생명 감소 처리
        if (lostWords.length > 0) {
          setLives(prevLives => {
            const newLives = prevLives - lostWords.length;
            if (newLives <= 0) {
              gameOver();
            }
            return Math.max(0, newLives);
          });
        }
        
        // 화면에 남아있는 단어들만 반환
        return movedWords.filter(word => word.y < 200);
      });
    }, 80);

    // 새 단어 생성 (주기 조정)
    spawnIntervalRef.current = setInterval(() => {
      spawnNewWord(brand);
    }, 2500);

    // 게임 시간 카운터
    timeIntervalRef.current = setInterval(() => {
      setGameTime(prev => prev + 1);
    }, 1000);
  };

  const spawnNewWord = (brand: BrandData) => {
    
    // 특별 키워드 (할인쿠폰, 무료음료, 리워드 등) 20% 확률로 생성
    const specialKeywords = brand.keywords.filter(keyword => 
      keyword.includes('할인쿠폰') || keyword.includes('무료') || keyword.includes('리워드') || keyword.includes('쿠폰')
    );
    
    const isSpecial = Math.random() < 0.2 && specialKeywords.length > 0;
    const randomWord = isSpecial 
      ? specialKeywords[Math.floor(Math.random() * specialKeywords.length)]
      : brand.keywords[Math.floor(Math.random() * brand.keywords.length)];
    
    const newWord: FallingWord = {
      id: Date.now().toString() + Math.random(),
      text: randomWord,
      x: Math.random() * (width - 200) + 50,
      y: 0,
      isSpecial: isSpecial
    };
    
    setFallingWords(prev => [...prev, newWord]);
  };

  const handleInputChange = (text: string) => {
    setInputText(text);
    
    if (text.trim() === '') return;

    // 정확히 일치하는 단어 찾기
    setFallingWords(prev => {
      const wordIndex = prev.findIndex(word => 
        word.text.toLowerCase() === text.trim().toLowerCase()
      );
      
      if (wordIndex !== -1) {
        const matchedWord = prev[wordIndex];
        const pointsEarned = matchedWord.text.length * 10;
        
        setScore(prev => prev + pointsEarned);
        setWordsTyped(prev => prev + 1);
        
        // 입력창 초기화
        setInputText('');
        
        // 매칭된 단어 제거
        return prev.filter((_, index) => index !== wordIndex);
      }
      
      return prev;
    });
  };

  const gameOver = () => {
    setIsPlaying(false);
    
    // 모든 타이머 정리
    if (gameIntervalRef.current) {
      clearInterval(gameIntervalRef.current);
      gameIntervalRef.current = null;
    }
    if (spawnIntervalRef.current) {
      clearTimeout(spawnIntervalRef.current);
      spawnIntervalRef.current = null;
    }
    if (timeIntervalRef.current) {
      clearInterval(timeIntervalRef.current);
      timeIntervalRef.current = null;
    }
    
    // 30P 적립 (게임 완료 보상)
    const gameCompletionPoints = 30;
    setEarnedPoints(gameCompletionPoints);
    
    try {
      setTimeout(() => {
        updatePoints(gameCompletionPoints, `${currentBrand?.name} 타자게임 완료`, 'mission');
      }, 0);
    } catch (error) {
      console.log('포인트 업데이트 에러:', error);
    }
    
    // 포인트 적립 팝업 먼저 표시
    setShowPointsPopup(true);
    
    // 3초 후 게임 오버 화면 표시
    setTimeout(() => {
      setShowPointsPopup(false);
      setShowGameOver(true);
    }, 3000);
  };

  const playAgain = () => {
    setShowGameOver(false);
    if (currentBrand) {
      startGame(currentBrand);
    }
  };

  const changeBrand = () => {
    setShowGameOver(false);
    setShowBrandSelection(true);
    setIsPlaying(false);
    if (gameIntervalRef.current) {
      clearInterval(gameIntervalRef.current);
      gameIntervalRef.current = null;
    }
    if (spawnIntervalRef.current) {
      clearTimeout(spawnIntervalRef.current);
      spawnIntervalRef.current = null;
    }
    if (timeIntervalRef.current) {
      clearInterval(timeIntervalRef.current);
      timeIntervalRef.current = null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 브랜드 선택 모달 */}
      <Modal visible={showBrandSelection} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.brandSelectionContainer}>
            <Text style={styles.brandSelectionTitle}>플레이할 브랜드를 선택하세요!</Text>
            <ScrollView contentContainerStyle={styles.brandGrid}>
              {Object.entries(brandData).map(([key, brand]) => (
                <TouchableOpacity
                  key={key}
                  style={styles.brandButton}
                  onPress={() => selectBrand(key)}
                >
                  <Image
                    source={{ uri: brand.logoUrl }}
                    style={styles.brandLogo}
                    resizeMode="contain"
                  />
                  <Text style={styles.brandName}>{brand.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.brandSelectionHint}>
              선택한 브랜드의 상품명, 관련 용어가 나옵니다.
            </Text>
          </View>
        </SafeAreaView>
      </Modal>

      {/* 게임 화면 */}
      {currentBrand && !showBrandSelection && (
        <KeyboardAvoidingView 
          style={styles.gameContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          {/* 헤더 */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.gameTitle}>{currentBrand.name} 타자 게임</Text>
            <View style={{ width: 24 }} />
          </View>

          {/* 이벤트 배너 - 상단 고정 */}
          {showEventBanner && (
            <View style={styles.eventBannerFixed}>
              <Text style={styles.eventBannerText}>{eventText}</Text>
            </View>
          )}

          {/* 점수 표시 */}
          <View style={styles.scoreContainer}>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreLabel}>점수</Text>
              <Text style={styles.scoreValue}>{score}</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreLabel}>생명</Text>
              <Text style={[styles.scoreValue, { color: lives > 2 ? '#4CAF50' : '#F44336' }]}>{lives}</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreLabel}>시간</Text>
              <Text style={styles.scoreValue}>{gameTime}초</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreLabel}>타이핑</Text>
              <Text style={styles.scoreValue}>{wordsTyped}개</Text>
            </View>
          </View>

          {/* 게임 영역 */}
          <View style={styles.gameArea}>
            {/* 배경 이미지 */}
            <Image
              source={{ uri: currentBrand.backgroundUrl }}
              style={styles.backgroundImage}
              resizeMode="cover"
            />
            
            {/* 배경 오버레이 */}
            <View style={styles.backgroundOverlay} />
            
            {/* 브랜드 로고 텍스트 */}
            <Text style={styles.backgroundBrandLogo}>{currentBrand.name}</Text>
            
            {/* 떨어지는 단어들 */}
            {fallingWords.map((word) => (
              <View
                key={word.id}
                style={[
                  word.isSpecial ? styles.specialWord : styles.fallingWord,
                  { 
                    top: word.y,
                    left: word.x
                  }
                ]}
              >
                {word.isSpecial ? (
                  <View style={styles.giftBox}>
                    <Text style={styles.giftBoxText}>🎁</Text>
                    <Text style={styles.specialWordText}>{word.text}</Text>
                  </View>
                ) : (
                  <Text style={styles.wordText}>{word.text}</Text>
                )}
              </View>
            ))}
            
            {/* 게임 안내 텍스트 */}
            {fallingWords.length === 0 && isPlaying && (
              <View style={styles.gameHint}>
                <Text style={styles.hintText}>단어가 곧 나타납니다...</Text>
              </View>
            )}
            {isPlaying && (
              <View style={{ position: 'absolute', top: 10, left: 10, zIndex: 110 }}>
                <Text style={{ color: '#FFC107', fontWeight: 'bold' }}>{eventText}</Text>
              </View>
            )}
          </View>

          {/* 게임 시작 버튼 */}
          {!isPlaying && (
            <View style={styles.startButtonContainer}>
              <TouchableOpacity 
                style={styles.startButton}
                onPress={() => currentBrand && startGame(currentBrand)}
              >
                <Text style={styles.startButtonText}>🎮 게임 시작하기</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* 입력 필드 - 최상단 고정 */}
          <View style={styles.inputContainerFixed}>
            <Text style={styles.inputLabel}>키워드 입력:</Text>
            <TextInput
              style={styles.inputField}
              value={inputText}
              onChangeText={handleInputChange}
              placeholder="키워드를 입력하세요 (예: 아메리카노)"
              placeholderTextColor="#999"
              autoFocus={false}
              autoCorrect={false}
              autoCapitalize="none"
              spellCheck={false}
              returnKeyType="done"
              blurOnSubmit={true}
              selectionColor="#4A90E2"
              underlineColorAndroid="transparent"
            />
          </View>
        </KeyboardAvoidingView>
      )}

      {/* 30P 적립 팝업 */}
      <Modal visible={showPointsPopup} animationType="fade" transparent>
        <View style={styles.pointsPopupOverlay}>
          <View style={styles.pointsPopupModal}>
            <View style={styles.pointsIcon}>
              <Text style={styles.pointsEmoji}>🎉</Text>
            </View>
            <Text style={styles.pointsTitle}>게임 완료!</Text>
            <Text style={styles.pointsAmount}>+{earnedPoints}P</Text>
            <Text style={styles.pointsSubtitle}>적립되었습니다!</Text>
            <View style={styles.pointsProgress}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '100%' }]} />
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* 게임 오버 모달 */}
      <Modal visible={showGameOver} animationType="fade" transparent>
        <View style={styles.gameOverOverlay}>
          <View style={styles.gameOverModal}>
            <Text style={styles.gameOverTitle}>게임 종료!</Text>
            <Text style={styles.finalScore}>최종 점수: {score}</Text>
            <Text style={styles.gameStats}>
              타이핑한 단어: {wordsTyped}개 | 플레이 시간: {gameTime}초
            </Text>
            <View style={styles.gameOverButtons}>
              <TouchableOpacity style={styles.playAgainButton} onPress={playAgain}>
                <Text style={styles.buttonText}>다시 하기</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.changeBrandButton} onPress={changeBrand}>
                <Text style={styles.buttonText}>브랜드 변경</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  brandSelectionContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  brandSelectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  brandButton: {
    width: (width - 80) / 2,
    height: 120,
    backgroundColor: '#FFF',
    borderRadius: 12,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  brandLogo: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  brandSelectionHint: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginTop: 20,
  },
  gameContainer: {
    flex: 1,
    paddingTop: 140,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  gameArea: {
    height: 250,
    backgroundColor: '#F8F9FA',
    position: 'relative',
    margin: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    zIndex: 1,
  },
  backgroundBrandLogo: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    fontSize: 60,
    color: 'rgba(0, 0, 0, 0.1)',
    fontWeight: 'bold',
    zIndex: 2,
  },
  fallingWord: {
    position: 'absolute',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    zIndex: 100,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  specialWord: {
    position: 'absolute',
    zIndex: 120,
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderWidth: 2,
    borderColor: '#FF9800',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  giftBox: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FF6B6B',
    alignItems: 'center',
    minWidth: 100,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  giftBoxText: {
    fontSize: 20,
    marginBottom: 2,
  },
  specialWordText: {
    color: '#E65100',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  wordText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  gameHint: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -20 }],
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    zIndex: 50,
  },
  hintText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  startButtonContainer: {
    margin: 20,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  eventBanner: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#FFF5E6',
    borderColor: '#FFC107',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  eventBannerText: {
    color: '#E65100',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  eventBannerFixed: {
    position: 'absolute',
    top: 2,
    left: 12,
    right: 12,
    zIndex: 1200,
    backgroundColor: '#FFF3E0',
    borderColor: '#FF9800',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  inputContainerFixed: {
    position: 'absolute',
    top: 5,
    left: 0,
    right: 0,
    zIndex: 1500,
    marginHorizontal: 16,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    borderColor: '#4A90E2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 8,
    textAlign: 'center',
  },
  inputField: {
    padding: 12,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    backgroundColor: '#F9F9F9',
    textAlign: 'center',
    minHeight: 50,
    color: '#000',
  },
  pointsPopupOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pointsPopupModal: {
    backgroundColor: '#FFF',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    marginHorizontal: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  pointsIcon: {
    marginBottom: 20,
  },
  pointsEmoji: {
    fontSize: 60,
  },
  pointsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  pointsAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  pointsSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  pointsProgress: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  gameOverOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameOverModal: {
    backgroundColor: '#FFF',
    padding: 30,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  gameOverTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F44336',
    marginBottom: 15,
  },
  finalScore: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
  },
  gameStats: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
  gameOverButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  playAgainButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  changeBrandButton: {
    backgroundColor: '#666',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
