import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [phone, setPhone] = useState('');
  const [agreeAll, setAgreeAll] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const envBase = (process.env.EXPO_PUBLIC_API_BASE as string) || undefined;
  const extraBase = (Constants?.expoConfig as any)?.extra?.EXPO_PUBLIC_API_BASE as string | undefined;
  const host = (Constants?.expoConfig as any)?.hostUri?.split(':')?.[0];
  const inferredBase = host ? `http://${host}:8000` : undefined;
  const API_BASE = envBase || extraBase || inferredBase || 'http://localhost:8000';

  const handleAgreeAll = () => {
    const newValue = !agreeAll;
    setAgreeAll(newValue);
    setAgreeTerms(newValue);
    setAgreePrivacy(newValue);
  };

  const handleAgreeTerms = () => {
    const newValue = !agreeTerms;
    setAgreeTerms(newValue);
    if (!newValue) setAgreeAll(false);
    else if (agreePrivacy) setAgreeAll(true);
  };

  const handleAgreePrivacy = () => {
    const newValue = !agreePrivacy;
    setAgreePrivacy(newValue);
    if (!newValue) setAgreeAll(false);
    else if (agreeTerms) setAgreeAll(true);
  };

  const onSubmit = async () => {
    if (!name || !email || !password || !phone) {
      Alert.alert('입력 확인', '이름, 이메일, 전화번호, 비밀번호를 입력해주세요.');
      return;
    }
    if (!agreeTerms || !agreePrivacy) {
      Alert.alert('약관 동의', '필수 약관에 동의해주세요.');
      return;
    }
    const phoneOnlyDigits = phone.replace(/\D/g, '');
    if (phoneOnlyDigits.length < 9) {
      Alert.alert('전화번호 확인', '올바른 전화번호를 입력해주세요.');
      return;
    }
    if (password !== passwordConfirm) {
      Alert.alert('비밀번호 불일치', '비밀번호가 일치하지 않습니다.');
      return;
    }
    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, phone: phoneOnlyDigits }),
      });
      const contentType = res.headers.get('content-type') || '';
      let data: any = null;
      try {
        if (contentType.includes('application/json')) {
          data = await res.json();
        } else {
          data = await res.text();
        }
      } catch (_) {
        // 본문이 비어있거나 JSON 파싱 실패 시 텍스트로 재시도
        try { data = await res.text(); } catch { data = null; }
      }
      if (!res.ok) {
        const message = typeof data === 'string' ? data : (data?.detail ?? '회원가입에 실패했습니다.');
        throw new Error(message);
      }
      const needsEmailConfirm = data?.confirmation_sent === true;
      Alert.alert('회원가입 요청 완료', needsEmailConfirm ? '이메일 확인 링크를 확인해주세요.' : '회원가입이 완료되었습니다.');
      router.back();
    } catch (err: any) {
      Alert.alert('오류', err.message ?? '알 수 없는 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="#1DA1F2" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>BrandMoa</Text>
          <View style={styles.headerRight} />
        </View>

        <View style={styles.content}>
          {/* 제목과 설명 */}
          <View style={styles.titleSection}>
            <Text style={styles.greeting}>안녕하세요!</Text>
            <Text style={styles.subtitle}>브아~~가 처음이세요?</Text>
            
            {/* BrandMoa 로고 이미지 */}
            <View style={styles.imageContainer}>
              <Text style={styles.brandMoaText}>BrandMoa</Text>
              <Text style={styles.brandMoaEmoji}>🌍</Text>
            </View>
            
            <Text style={styles.description}>회원가입을 위해 필요한 정보를 입력해주세요.</Text>
          </View>

          {/* 입력 필드들 */}
          <View style={styles.inputSection}>
            <TextInput
              style={styles.input}
              placeholder="이름"
              placeholderTextColor="#CCCCCC"
              value={name}
              onChangeText={setName}
            />
            
            <TextInput
              style={styles.input}
              placeholder="이메일 주소"
              placeholderTextColor="#CCCCCC"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              style={styles.input}
              placeholder="전화번호"
              placeholderTextColor="#CCCCCC"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <TextInput
              style={styles.input}
              placeholder="비밀번호"
              placeholderTextColor="#CCCCCC"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              importantForAutofill="no"
              textContentType="oneTimeCode"
              value={password}
              onChangeText={setPassword}
            />

            <TextInput
              style={styles.input}
              placeholder="비밀번호 확인"
              placeholderTextColor="#CCCCCC"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              importantForAutofill="no"
              textContentType="oneTimeCode"
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
            />
          </View>

          {/* 약관 동의 섹션 */}
          <View style={styles.agreementSection}>
            <TouchableOpacity style={styles.agreementItem} onPress={handleAgreeAll}>
              <Ionicons 
                name={agreeAll ? "checkbox" : "checkbox-outline"} 
                size={20} 
                color={agreeAll ? "#1DA1F2" : "#CCCCCC"} 
              />
              <Text style={styles.agreementText}>약관 전체 동의하기</Text>
            </TouchableOpacity>

            <View style={styles.separator} />

            <TouchableOpacity style={styles.agreementItem} onPress={handleAgreeTerms}>
              <Ionicons 
                name={agreeTerms ? "checkbox" : "checkbox-outline"} 
                size={18} 
                color={agreeTerms ? "#1DA1F2" : "#CCCCCC"} 
              />
              <Text style={styles.subAgreementText}>[필수] 이용약관 동의</Text>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>보기</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity style={styles.agreementItem} onPress={handleAgreePrivacy}>
              <Ionicons 
                name={agreePrivacy ? "checkbox" : "checkbox-outline"} 
                size={18} 
                color={agreePrivacy ? "#1DA1F2" : "#CCCCCC"} 
              />
              <Text style={styles.subAgreementText}>[필수] 개인정보 수집 및 이용동의</Text>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>보기</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          {/* 가입 버튼 */}
          <TouchableOpacity 
            style={[styles.submitButton, submitting && { opacity: 0.6 }]} 
            onPress={onSubmit} 
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitText}>다음</Text>
            )}
          </TouchableOpacity>

          {/* 하단 카피라이트 */}
          <View style={styles.footer}>
            <Text style={styles.copyright}>BrandMoa 2025</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1DA1F2',
  },
  headerRight: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  titleSection: {
    marginBottom: 32,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  brandMoaImage: {
    width: 120,
    height: 120,
  },
  brandMoaText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1DA1F2',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'system',
    letterSpacing: 2,
  },
  brandMoaEmoji: {
    fontSize: 80,
    textAlign: 'center',
  },
  inputSection: {
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DEE2E6',
    color: '#212529',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  agreementSection: {
    marginBottom: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  agreementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  agreementText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginLeft: 12,
    flex: 1,
  },
  subAgreementText: {
    fontSize: 14,
    color: '#495057',
    marginLeft: 12,
    flex: 1,
  },
  viewButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  viewButtonText: {
    fontSize: 12,
    color: '#6C757D',
  },
  separator: {
    height: 1,
    backgroundColor: '#E9ECEF',
    marginVertical: 8,
  },
  submitButton: {
    backgroundColor: '#1DA1F2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  copyright: {
    fontSize: 12,
    color: '#ADB5BD',
  },
});