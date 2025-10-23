import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from './_contexts/PointContext';

export default function NPayConversionScreen() {
  const [conversionPoints, setConversionPoints] = useState('');
  const { currentPoints, naverPayPoints, convertedPoints, remainingPoints, convertPoints } = usePoints();
  
  const [displayCurrentPoints, setDisplayCurrentPoints] = useState(currentPoints);
  const [displayNaverPayPoints, setDisplayNaverPayPoints] = useState(naverPayPoints);
  const [displayConvertedPoints, setDisplayConvertedPoints] = useState(0);
  const [displayRemainingPoints, setDisplayRemainingPoints] = useState(currentPoints);

  useEffect(() => {
    setDisplayCurrentPoints(currentPoints);
    setDisplayNaverPayPoints(naverPayPoints);
    setDisplayRemainingPoints(remainingPoints);
    setDisplayConvertedPoints(convertedPoints);
  }, [currentPoints, naverPayPoints, remainingPoints, convertedPoints]);

  const handleConversion = () => {
    const points = parseInt(conversionPoints);
    if (!points || points < 500) {
      Alert.alert('알림', '500P 이상부터 전환 가능합니다.');
      return;
    }
    
    if (points > currentPoints) {
      Alert.alert('알림', '보유 포인트가 부족합니다.');
      return;
    }

    try {
      convertPoints(points);
      Alert.alert('전환 완료', `${points}P가 네이버페이 포인트로 전환되었습니다.`);
      setConversionPoints('');
    } catch (error) {
      Alert.alert('오류', error instanceof Error ? error.message : '전환 중 오류가 발생했습니다.');
    }
  };

  const handleQuickSelect = (points: number) => {
    setConversionPoints(points.toString());
  };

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
        <Text style={styles.headerTitle}>네이버페이 포인트 전환</Text>
        <View style={styles.placeholder} />
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
        {/* 안내 메시지 */}
        <View style={styles.noticeContainer}>
          <View style={styles.noticeIcon}>
            <Text style={styles.exclamationMark}>!</Text>
          </View>
          <Text style={styles.noticeText}>500P부터 네이버페이 포인트로 전환할 수 있어요!</Text>
        </View>

                 {/* 현재 보유 포인트 */}
         <View style={styles.currentPointsContainer}>
           <Text style={styles.currentPointsLabel}>현재 보유 포인트</Text>
           <View style={styles.currentPointsValue}>
             <View style={styles.coinIcon}>
               <Text style={styles.coinText}>₩</Text>
             </View>
             <Text style={styles.pointsAmount}>{displayCurrentPoints.toLocaleString()}P</Text>
           </View>
         </View>

        {/* 전환 포인트 입력 */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>전환할 포인트</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.pointInput}
              value={conversionPoints}
              onChangeText={setConversionPoints}
              placeholder="0"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
            <Text style={styles.pointUnit}>P</Text>
          </View>
          <Text style={styles.inputHint}>최소 500P 이상 입력해주세요</Text>
        </View>

        {/* 숫자 버튼 */}
        <View style={styles.quickButtonsContainer}>
          <Text style={styles.quickButtonsLabel}>빠른 선택</Text>
          <View style={styles.quickButtons}>
            <TouchableOpacity 
              style={styles.quickButton}
              onPress={() => handleQuickSelect(500)}
            >
              <Text style={styles.quickButtonText}>500P</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickButton}
              onPress={() => handleQuickSelect(1000)}
            >
              <Text style={styles.quickButtonText}>1,000P</Text>
            </TouchableOpacity>
                         <TouchableOpacity 
               style={styles.quickButton}
               onPress={() => handleQuickSelect(displayCurrentPoints)}
             >
               <Text style={styles.quickButtonText}>전체</Text>
             </TouchableOpacity>
          </View>
        </View>

        {/* 전환 정보 */}
        <View style={styles.conversionInfo}>
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>전환 포인트</Text>
            <Text style={styles.conversionValue}>{conversionPoints || '0'}P</Text>
          </View>
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>전환 후 네이버페이 포인트</Text>
            <Text style={styles.conversionValue}>
              {conversionPoints && !isNaN(parseInt(conversionPoints))
                ? (displayNaverPayPoints + parseInt(conversionPoints)).toLocaleString()
                : displayNaverPayPoints.toLocaleString()}P
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>전환 후 잔여 포인트</Text>
            <Text style={styles.conversionValue}>
              {conversionPoints && !isNaN(parseInt(conversionPoints)) 
                ? Math.max(0, displayCurrentPoints - parseInt(conversionPoints)).toLocaleString() 
                : displayCurrentPoints.toLocaleString()}P
            </Text>
          </View>
        </View>

        {/* 전환하기 버튼 */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[
              styles.conversionButton,
              (!conversionPoints || parseInt(conversionPoints) < 500) && styles.conversionButtonDisabled
            ]}
            onPress={handleConversion}
            disabled={!conversionPoints || parseInt(conversionPoints) < 500}
          >
            <Text style={[
              styles.conversionButtonText,
              (!conversionPoints || parseInt(conversionPoints) < 500) && styles.conversionButtonTextDisabled
            ]}>
              전환하기
            </Text>
          </TouchableOpacity>
        </View>
        
        </ScrollView>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 34,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  noticeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  noticeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF9800',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exclamationMark: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  noticeText: {
    flex: 1,
    fontSize: 16,
    color: '#856404',
    fontWeight: '500',
  },
  currentPointsContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  currentPointsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  currentPointsValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFC107',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  coinText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pointsAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFF',
  },
  pointInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'right',
  },
  pointUnit: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginLeft: 8,
  },
  inputHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  quickButtonsContainer: {
    marginBottom: 24,
  },
  quickButtonsLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  quickButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingVertical: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  quickButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  conversionInfo: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
  },
  conversionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  conversionLabel: {
    fontSize: 14,
    color: '#666',
  },
  conversionValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  buttonContainer: {
    paddingVertical: 20,
    marginTop: 20,
  },
  conversionButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  conversionButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  conversionButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  conversionButtonTextDisabled: {
    color: '#999',
  },
});
