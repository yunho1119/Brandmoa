import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import BottomNavigation from './components/BottomNavigation';

interface User {
  id: number;
  name: string;
  age: number;
  mbti: string;
  compatibility: number;
  commonBrands: string[];
  avatar: string;
  location: string;
  lastActive: string;
  bio: string;
  brandTags: string[];
}

interface ChatMessage {
  id: number;
  userId: number;
  message: string;
  timestamp: string;
  isMe: boolean;
}

export default function BrandCompatibilityScreen() {
  const [selectedTab, setSelectedTab] = useState<'compatibility' | 'chat'>('compatibility');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');

  const similarUsers: User[] = [
    {
      id: 1,
      name: '민지',
      age: 26,
      mbti: 'ENFP',
      compatibility: 94,
      commonBrands: ['나이키', '스타벅스', '무신사'],
      avatar: '👩‍💼',
      location: '강남구',
      lastActive: '방금 전',
      bio: '운동과 카페를 사랑하는 직장인',
      brandTags: ['스포츠', '카페', '패션']
    },
    {
      id: 2,
      name: '지훈',
      age: 29,
      mbti: 'ENFJ',
      compatibility: 88,
      commonBrands: ['애플', '스타벅스', '올리브영'],
      avatar: '👨‍💻',
      location: '홍대',
      lastActive: '5분 전',
      bio: 'IT 개발자, 테크 제품 리뷰어',
      brandTags: ['테크', '카페', '뷰티']
    },
    {
      id: 3,
      name: '수연',
      age: 24,
      mbti: 'ENFP',
      compatibility: 85,
      commonBrands: ['자라', '올리브영', '무신사'],
      avatar: '👩‍🎨',
      location: '신촌',
      lastActive: '10분 전',
      bio: '패션 디자이너, 트렌드 헌터',
      brandTags: ['패션', '뷰티', '트렌드']
    }
  ];

  const getCompatibilityColor = (compatibility: number) => {
    if (compatibility >= 90) return '#4CAF50';
    if (compatibility >= 80) return '#FF9500';
    return '#FF5722';
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedUser) {
      const message: ChatMessage = {
        id: chatMessages.length + 1,
        userId: 0, // 내 메시지
        message: newMessage.trim(),
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      };
      setChatMessages([...chatMessages, message]);
      setNewMessage('');
      
      // 자동 응답 시뮬레이션
      setTimeout(() => {
        const response: ChatMessage = {
          id: chatMessages.length + 2,
          userId: selectedUser.id,
          message: '안녕하세요! 같은 브랜드를 좋아하시는군요 😊',
          timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
          isMe: false
        };
        setChatMessages(prev => [...prev, response]);
      }, 1000);
    }
  };

  const startChat = (user: User) => {
    setSelectedUser(user);
    setSelectedTab('chat');
    setChatMessages([
      {
        id: 1,
        userId: user.id,
        message: `안녕하세요! ${user.commonBrands.join(', ')} 브랜드를 공통으로 좋아하시는군요!`,
        timestamp: '14:30',
        isMe: false
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => {
            if (selectedTab === 'chat') {
              setSelectedTab('compatibility');
              setSelectedUser(null);
            } else {
              router.back();
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {selectedTab === 'compatibility' ? '브랜드 궁합도' : `${selectedUser?.name}님과 채팅`}
        </Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      {selectedTab === 'compatibility' ? (
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* 내 프로필 요약 */}
          <View style={styles.myProfileSection}>
            <View style={styles.myProfileCard}>
              <View style={styles.myAvatar}>
                <Text style={styles.myAvatarText}>🙋‍♀️</Text>
              </View>
              <View style={styles.myProfileInfo}>
                <Text style={styles.myName}>나</Text>
                <Text style={styles.myMbti}>ENFP • 활발한 라이프스타일러</Text>
                <View style={styles.myBrandTags}>
                  <View style={styles.brandTag}>
                    <Text style={styles.brandTagText}>스포츠</Text>
                  </View>
                  <View style={styles.brandTag}>
                    <Text style={styles.brandTagText}>카페</Text>
                  </View>
                  <View style={styles.brandTag}>
                    <Text style={styles.brandTagText}>트렌디</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* 궁합도 설명 */}
          <View style={styles.explanationSection}>
            <View style={styles.explanationCard}>
              <Ionicons name="people" size={24} color="#4A90E2" />
              <View style={styles.explanationContent}>
                <Text style={styles.explanationTitle}>브랜드 궁합도란?</Text>
                <Text style={styles.explanationText}>
                  같은 브랜드를 좋아하고 비슷한 소비 패턴을 가진 사람들과의 호환성을 AI가 분석한 결과입니다.
                </Text>
              </View>
            </View>
          </View>

          {/* 비슷한 취향의 사람들 */}
          <View style={styles.usersSection}>
            <Text style={styles.sectionTitle}>🎯 나와 비슷한 취향의 브아들</Text>
            <Text style={styles.sectionSubtitle}>공통 브랜드와 성향을 바탕으로 찾은 사람들</Text>
            
            {similarUsers.map((user) => (
              <TouchableOpacity 
                key={user.id} 
                style={styles.userCard}
                onPress={() => startChat(user)}
              >
                {/* 궁합도 배지 */}
                <View style={[styles.compatibilityBadge, { backgroundColor: getCompatibilityColor(user.compatibility) }]}>
                  <Text style={styles.compatibilityText}>{user.compatibility}%</Text>
                </View>
                
                {/* 사용자 정보 */}
                <View style={styles.userHeader}>
                  <View style={styles.userAvatar}>
                    <Text style={styles.userAvatarText}>{user.avatar}</Text>
                  </View>
                  <View style={styles.userInfo}>
                    <View style={styles.userNameRow}>
                      <Text style={styles.userName}>{user.name}</Text>
                      <Text style={styles.userAge}>{user.age}세</Text>
                      <Text style={styles.userMbti}>{user.mbti}</Text>
                    </View>
                    <Text style={styles.userLocation}>📍 {user.location} • {user.lastActive}</Text>
                    <Text style={styles.userBio}>{user.bio}</Text>
                  </View>
                </View>
                
                {/* 공통 브랜드 */}
                <View style={styles.commonBrandsSection}>
                  <Text style={styles.commonBrandsTitle}>공통 브랜드</Text>
                  <View style={styles.commonBrandsList}>
                    {user.commonBrands.map((brand, index) => (
                      <View key={index} style={styles.commonBrand}>
                        <Text style={styles.commonBrandText}>{brand}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                
                {/* 브랜드 태그 */}
                <View style={styles.userBrandTags}>
                  {user.brandTags.map((tag, index) => (
                    <View key={index} style={styles.userBrandTag}>
                      <Text style={styles.userBrandTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
                
                {/* 채팅 시작 버튼 */}
                <View style={styles.chatStartButton}>
                  <Ionicons name="chatbubble" size={16} color="#4A90E2" />
                  <Text style={styles.chatStartText}>채팅하기</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* 하단 여백 */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      ) : (
        /* 채팅 화면 */
        <View style={styles.chatContainer}>
          <ScrollView style={styles.chatScrollView}>
            {chatMessages.map((message) => (
              <View 
                key={message.id} 
                style={[
                  styles.messageContainer,
                  message.isMe ? styles.myMessage : styles.otherMessage
                ]}
              >
                {!message.isMe && (
                  <View style={styles.messageAvatar}>
                    <Text style={styles.messageAvatarText}>{selectedUser?.avatar}</Text>
                  </View>
                )}
                <View style={[
                  styles.messageBubble,
                  message.isMe ? styles.myMessageBubble : styles.otherMessageBubble
                ]}>
                  <Text style={[
                    styles.messageText,
                    message.isMe ? styles.myMessageText : styles.otherMessageText
                  ]}>
                    {message.message}
                  </Text>
                  <Text style={styles.messageTime}>{message.timestamp}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
          
          {/* 메시지 입력 */}
          <View style={styles.messageInputContainer}>
            <View style={styles.messageInputWrapper}>
              <TextInput
                style={styles.messageInput}
                value={newMessage}
                onChangeText={setNewMessage}
                placeholder="메시지를 입력하세요..."
                multiline
              />
              <TouchableOpacity 
                style={styles.sendButton}
                onPress={handleSendMessage}
              >
                <Ionicons name="send" size={20} color="#4A90E2" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <BottomNavigation activeTab="mybrand" />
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
  settingsButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  myProfileSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  myProfileCard: {
    flexDirection: 'row',
    backgroundColor: '#F0F8FF',
    borderRadius: 16,
    padding: 16,
  },
  myAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  myAvatarText: {
    fontSize: 24,
  },
  myProfileInfo: {
    flex: 1,
  },
  myName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  myMbti: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  myBrandTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  brandTag: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  brandTagText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  explanationSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  explanationCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  explanationContent: {
    flex: 1,
    marginLeft: 12,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  usersSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    position: 'relative',
  },
  compatibilityBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  compatibilityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  userAvatarText: {
    fontSize: 20,
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  userAge: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  userMbti: {
    fontSize: 12,
    backgroundColor: '#FF6B9D',
    color: '#FFFFFF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    fontWeight: '500',
  },
  userLocation: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  userBio: {
    fontSize: 13,
    color: '#666',
  },
  commonBrandsSection: {
    marginBottom: 12,
  },
  commonBrandsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  commonBrandsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  commonBrand: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  commonBrandText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  userBrandTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  userBrandTag: {
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  userBrandTagText: {
    fontSize: 11,
    color: '#4A90E2',
    fontWeight: '500',
  },
  chatStartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    paddingVertical: 10,
  },
  chatStartText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '600',
    marginLeft: 4,
  },
  // 채팅 스타일
  chatContainer: {
    flex: 1,
  },
  chatScrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  messageAvatarText: {
    fontSize: 14,
  },
  messageBubble: {
    maxWidth: '70%',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  myMessageBubble: {
    backgroundColor: '#4A90E2',
  },
  otherMessageBubble: {
    backgroundColor: '#F0F0F0',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 18,
  },
  myMessageText: {
    color: '#FFFFFF',
  },
  otherMessageText: {
    color: '#333',
  },
  messageTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    textAlign: 'right',
  },
  messageInputContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  messageInputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F8F9FA',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  messageInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 8,
    padding: 4,
  },
  bottomSpacing: {
    height: 100,
  },
});
