import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface BrandRequest {
  id: string;
  brandName: string;
  reason: string;
  supporters: number;
  goal: number;
  category: string;
  createdAt: string;
  userName: string;
  hasSupported: boolean;
  status: 'active' | 'completed' | 'contacted';
  rewards?: string[];
  brandMessage?: string;
  userComments?: Array<{
    userName: string;
    comment: string;
    emoji: string;
  }>;
}

const STORAGE_KEY = '@brand_requests';

export default function BrandRequestScreen() {
  const [requests, setRequests] = useState<BrandRequest[]>([]);
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [newReason, setNewReason] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [selectedTab, setSelectedTab] = useState<'hot' | 'new' | 'completed'>('hot');

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      // 기존 데이터 강제 삭제 후 새 데이터 로드 (업데이트된 데이터 적용을 위해)
      await AsyncStorage.removeItem(STORAGE_KEY);
      
      // 초기 더미 데이터
        const initialData: BrandRequest[] = [
          {
            id: '1',
            brandName: '무신사',
            reason: '패션 좋아하는 사람들 많은데 무신사 포인트 적립되면 좋겠어요! 매달 옷 사는데 포인트로 환급받고 싶어요 🙏',
            supporters: 300,
            goal: 300,
            category: '패션',
            createdAt: '2025-01-10',
            userName: '패션러버',
            hasSupported: true,
            status: 'completed',
            rewards: ['무신사 전 상품 15% 할인', '무료배송 쿠폰 10장', '매월 스탠다드 쿠폰 5,000원', '신상품 조기 공개'],
            brandMessage: '안녕하세요, 무신사입니다! 👕✨\n\n300명의 패션 러버분들이 저희를 찾아주셨어요! 정말 기쁘고 감사한 마음뿐입니다! 🥹\n\n이렇게 많은 분들이 무신사를 원해주시다니... 진심으로 감격스럽습니다! 여러분의 사랑에 보답하기 위해 특별한 혜택을 준비했어요!\n\n저희를 불러주신 만큼, 최고의 혜택으로 보답하겠습니다!\n\n🎁 브랜드모아 회원님들만을 위한 특별 혜택:\n• 무신사 전 상품 15% 할인\n• 무료배송 쿠폰 10장 증정\n• 매월 스탠다드 쿠폰 5,000원\n• 신상품 출시 시 조기 공개!\n\n여러분이 저희를 찾아주셔서 이렇게 뿌듯하고 행복할 수가 없어요! 앞으로 더 멋진 패션과 트렌디한 스타일로 보답하겠습니다! 👔\n\n함께해주셔서 진심으로 감사합니다!\n\n- 무신사 전 임직원 일동 🖤',
            userComments: [
              {
                userName: '패션러버',
                comment: '제가 요청한 무신사가!! 😭 할인 쿠폰에 무배까지!! 무신사 찾아주셔서 고맙다는 말 진짜 감동이에요!',
                emoji: '🎉'
              },
              {
                userName: '옷쟁이',
                comment: '15% 할인 실화냐고요!! 매달 옷 사는데 이제 포인트도 받고 할인도 받고 완전 이득!! 무신사 최고 👕',
                emoji: '😍'
              },
              {
                userName: '스트릿패션',
                comment: '신상품 조기 공개 혜택 대박이에요!! 무신사 진심으로 감사드립니다! 앞으로 더 자주 이용할게요!',
                emoji: '🔥'
              },
              {
                userName: '쇼핑중독',
                comment: '우리를 찾아줘서 고맙다는 메시지... 저야말로 감사하죠! 무신사 사랑해요 🖤',
                emoji: '💖'
              }
            ]
          },
          {
            id: '2',
            brandName: '컬리',
            reason: '신선식품 자주 주문하는데 컬리 포인트 적립되면 너무 좋을 것 같아요. 새벽배송 최고!',
            supporters: 300,
            goal: 300,
            category: '식품',
            createdAt: '2025-01-12',
            userName: '새벽배송러',
            hasSupported: true,
            status: 'completed',
            rewards: ['컬리 첫 주문 10,000원 할인', '무료배송 쿠폰 15장', '매월 신선식품 특가', '컬리 멤버십 3개월 무료'],
            brandMessage: '안녕하세요, 마켓컬리입니다! 🥬🥕\n\n300명의 고객님들이 저희를 찾아주셨어요! 정말 감사하고 너무너무 기쁩니다! 😊\n\n여러분께서 컬리를 원해주시다니... 이렇게 많은 사랑을 받다니 믿을 수가 없네요! 저희를 불러주신 것에 대한 감사의 마음을 담아, 특별한 혜택을 준비했습니다!\n\n신선한 식재료를 사랑하는 여러분께 감사의 마음을 전하고 싶어요!\n\n🎁 브랜드모아 회원님들만을 위한 프리미엄 혜택:\n• 첫 주문 즉시 10,000원 할인\n• 무료배송 쿠폰 15장 증정\n• 매월 신선식품 특가 알림\n• 컬리 멤버십 3개월 무료!\n\n여러분이 저희를 찾아주셔서 이렇게 행복한 마음이에요! 앞으로 더 신선하고 좋은 제품으로 보답하겠습니다! 🥗\n\n함께해주셔서 진심으로 감사드립니다!\n\n- 마켓컬리 전 직원 일동 💜',
            userComments: [
              {
                userName: '새벽배송러',
                comment: '제가 요청한 컬리가!! 😭 10,000원 할인에 무배 15장이라니!! 컬리 찾아주셔서 정말 감사해요!',
                emoji: '🎉'
              },
              {
                userName: '신선식품러버',
                comment: '멤버십 3개월 무료 완전 대박!! 컬리 관계자분들 진심이 느껴져요! 너무 감사합니다 💜',
                emoji: '😍'
              },
              {
                userName: '요리사',
                comment: '매일 신선식품 주문하는데 이런 혜택이!! 우리를 찾아줘서 고맙다는 말에 감동받았어요 🥬',
                emoji: '💕'
              },
              {
                userName: '주부A',
                comment: '새벽배송으로 신선한 재료 받는데 포인트까지!! 컬리 사랑합니다! 매일 이용할게요!',
                emoji: '🥰'
              },
              {
                userName: '건강식러버',
                comment: '신선식품 특가 알림까지!! 진짜 디테일하게 준비해주셨네요 ㅠㅠ 감사합니다!',
                emoji: '🙏'
              }
            ]
          },
          {
            id: '3',
            brandName: '올리브영',
            reason: '뷰티 제품 자주 사는데 올리브영 포인트 적립되면 대박일 것 같아요! 주변에 올영 가는 사람 진짜 많아요',
            supporters: 300,
            goal: 300,
            category: '뷰티',
            createdAt: '2025-01-08',
            userName: '뷰티덕후',
            hasSupported: true,
            status: 'completed',
            rewards: ['올리브영 20% 할인 쿠폰', '매월 뷰티 샘플 키트', '멤버십 VIP 1년 무료', '신제품 출시 시 우선 구매권'],
            brandMessage: '안녕하세요! 올리브영입니다 💄✨\n\n300명의 뷰티 러버분들이 저희를 찾아주셔서 정말정말 기쁩니다! 이렇게 많은 사랑을 받다니 믿기지 않아요 😊\n\n여러분께서 저희를 불러주신 것에 대한 감사의 마음을 담아, 특별한 혜택을 준비했어요! 저희를 원해주셔서 너무 감사하고, 이 기쁨을 여러분과 함께 나누고 싶습니다!\n\n🎁 브랜드모아 회원님들만을 위한 스페셜 혜택:\n• 올리브영 전 제품 20% 할인 쿠폰\n• 매월 신상 뷰티 샘플 키트 무료 증정\n• 멤버십 VIP 등급 1년 무료 업그레이드\n• 신제품 출시 시 선착순 구매권!\n\n여러분이 저희를 찾아주셔서 이렇게 행복한 순간을 맞이했어요! 앞으로 더 좋은 제품과 서비스로 보답하겠습니다 💕\n\n함께해주셔서 진심으로 감사드려요!\n\n- 올리브영 마케팅팀 드림 💄',
            userComments: [
              {
                userName: '뷰티덕후',
                comment: '제가 요청한 올영이 이렇게 빨리!! 😭 20% 할인에 VIP 등급까지!! 진짜 너무 감사해요 올리브영!!',
                emoji: '💕'
              },
              {
                userName: '스킨케어마니아',
                comment: '와... 매월 샘플 키트 증정이라니!! 이런 혜택 처음 봐요! 올영 너무 감사합니다 🙏',
                emoji: '✨'
              },
              {
                userName: '립덕후',
                comment: '신제품 우선 구매권 완전 대박이에요!! 항상 품절돼서 못 샀는데 ㅠㅠ 올영 사랑해요 💄',
                emoji: '😍'
              },
              {
                userName: '화장품덕후',
                comment: '찾아줘서 고맙다는 메시지 보고 감동받았어요... 저야말로 감사하죠! 앞으로 쭉 이용할게요!',
                emoji: '🥰'
              }
            ]
          },
          {
            id: '4',
            brandName: 'CGV',
            reason: '영화 자주 보는데 CGV 포인트 모으면 좋겠어요. 팝콘 세트 할인받고 싶어요!',
            supporters: 300,
            goal: 300,
            category: '엔터테인먼트',
            createdAt: '2025-01-13',
            userName: '영화매니아',
            hasSupported: true,
            status: 'completed',
            rewards: ['CGV 영화 관람권 20% 할인', '팝콘 콤보 무료 쿠폰 5장', '매월 조조 영화 무료 관람권', 'VIP 라운지 이용권'],
            brandMessage: '안녕하세요, CGV입니다! 🎬🍿\n\n300명의 영화 팬분들이 저희를 찾아주셨어요! 정말 감격스럽고 행복합니다! 🥹\n\n이렇게 많은 분들이 CGV를 원해주시다니... 여러분의 사랑에 보답하기 위해 최고의 혜택을 준비했습니다!\n\n저희를 불러주신 만큼, 영화관에서 더 특별한 경험을 선물해드리고 싶어요!\n\n🎁 브랜드모아 회원님들만을 위한 프리미엄 혜택:\n• CGV 영화 관람권 20% 할인\n• 팝콘 콤보 무료 쿠폰 5장\n• 매월 조조 영화 무료 관람권\n• VIP 라운지 이용권 증정!\n\n여러분이 저희를 찾아주셔서 이렇게 기쁜 마음으로 준비했어요! 앞으로도 최고의 영화 경험으로 보답하겠습니다! 🎥\n\n함께해주셔서 진심으로 감사합니다!\n\n- CGV 전 임직원 일동 ❤️',
            userComments: [
              {
                userName: '영화매니아',
                comment: '제가 요청한 CGV가 왔어요!! 😭 조조 영화 무료 관람권이라니!! CGV 찾아주셔서 고맙다는 말 완전 감동이에요!',
                emoji: '🎉'
              },
              {
                userName: '팝콘러버',
                comment: '팝콘 콤보 무료 쿠폰 5장!! 완전 대박!! 매주 영화 보는데 이제 공짜로 팝콘 먹을 수 있다니 ㅠㅠ',
                emoji: '🍿'
              },
              {
                userName: '데이트족',
                comment: 'VIP 라운지 이용권까지!! CGV 진심으로 감사드립니다! 데이트할 때 완전 좋겠어요!',
                emoji: '💕'
              },
              {
                userName: '시네마파라다이스',
                comment: '20% 할인에 조조 영화 무료!! 우리를 찾아줘서 고맙다는 메시지 보고 울컥했어요 😭',
                emoji: '🥰'
              },
              {
                userName: '영화덕후',
                comment: 'CGV 사랑해요!! 이런 혜택 주시다니 앞으로 매주 갈게요! 감사합니다!!',
                emoji: '🎬'
              }
            ]
          },
          {
            id: '5',
            brandName: '스타벅스',
            reason: '매일 아침 출근길에 스벅 들르는데 포인트 적립되면 너무 좋겠어요! 아메리카노 마시면서 포인트도 모으고 싶어요 ☕',
            supporters: 300,
            goal: 300,
            category: '카페',
            createdAt: '2025-01-14',
            userName: '카페러',
            hasSupported: true,
            status: 'completed',
            rewards: ['스타벅스 음료 30% 할인', '사이렌오더 무료 배달 쿠폰 10장', '골드 등급 즉시 승급', '매월 무료 음료 쿠폰 2장'],
            brandMessage: '안녕하세요, 스타벅스입니다! ☕✨\n\n300명의 커피 러버분들이 저희를 찾아주셨어요! 정말 기쁘고 감사한 마음입니다! 🥹\n\n이렇게 많은 분들이 스타벅스를 원해주시다니... 여러분의 사랑에 보답하기 위해 특별한 혜택을 준비했습니다!\n\n저희를 불러주신 만큼, 더욱 맛있는 커피와 특별한 경험을 선물해드리고 싶어요!\n\n🎁 브랜드모아 회원님들만을 위한 프리미엄 혜택:\n• 스타벅스 전 음료 30% 할인\n• 사이렌오더 무료 배달 쿠폰 10장\n• 골드 등급 즉시 승급\n• 매월 무료 음료 쿠폰 2장!\n\n여러분이 저희를 찾아주셔서 이렇게 행복한 마음이에요! 앞으로도 최고의 커피와 서비스로 보답하겠습니다! ☕\n\n함께해주셔서 진심으로 감사드립니다!\n\n- 스타벅스 코리아 전 파트너 일동 💚',
            userComments: [
              {
                userName: '카페러',
                comment: '제가 요청한 스벅이!! 😭 30% 할인에 골드 등급 즉시 승급이라니!! 찾아주셔서 고맙다는 말 완전 감동이에요!',
                emoji: '🎉'
              },
              {
                userName: '아메리카노중독',
                comment: '매일 출근길에 아메리카노 사는데 이런 혜택이!! 무료 음료 쿠폰까지!! 스벅 진심으로 감사합니다 ☕',
                emoji: '😍'
              },
              {
                userName: '카페인필수',
                comment: '사이렌오더 무료 배달 10장!! 완전 대박!! 우리를 찾아줘서 고맙다니 ㅠㅠ 감동이에요!',
                emoji: '💕'
              },
              {
                userName: '스벅러버',
                comment: '골드 등급 즉시 승급 실화?!! 몇 년 걸릴 줄 알았는데 ㅠㅠ 스타벅스 사랑합니다!!',
                emoji: '🥰'
              },
              {
                userName: '커피덕후',
                comment: '매월 무료 음료 2장!! 이런 디테일한 혜택까지!! 스벅 진짜 최고예요! 감사합니다!!',
                emoji: '🙏'
              }
            ]
          },
          {
            id: '8',
            brandName: '29CM',
            reason: '감성 패션 브랜드 29CM! 독특한 옷들 많은데 포인트 적립되면 더 자주 살 수 있을 것 같아요',
            supporters: 267,
            goal: 300,
            category: '패션',
            createdAt: '2025-01-14',
            userName: '감성러',
            hasSupported: false,
            status: 'active',
            rewards: []
          },
          {
            id: '9',
            brandName: '이마트24',
            reason: '편의점 거의 매일 가는데 이마트24 포인트 적립되면 정말 좋을 것 같아요!',
            supporters: 223,
            goal: 300,
            category: '편의점',
            createdAt: '2025-01-11',
            userName: '편의점러버',
            hasSupported: false,
            status: 'active',
            rewards: []
          },
          {
            id: '6',
            brandName: '쿠팡',
            reason: '로켓배송 자주 이용하는데 쿠팡 포인트 적립되면 정말 좋을 것 같아요! 거의 매일 쿠팡으로 장보는데 포인트 모으면 대박일 듯!',
            supporters: 300,
            goal: 300,
            category: '이커머스',
            createdAt: '2025-01-11',
            userName: '로켓배송러',
            hasSupported: true,
            status: 'completed',
            rewards: ['쿠팡 로켓배송 무료 1개월', '전 상품 10% 할인 쿠폰', '매월 10,000원 쿠폰', '로켓프레시 30% 할인'],
            brandMessage: '안녕하세요, 쿠팡입니다! 📦🚀\n\n300명의 고객님들이 저희를 찾아주셨어요! 정말 감사하고 너무 기쁩니다! 🥹\n\n이렇게 많은 분들이 쿠팡을 원해주시다니... 저희를 불러주신 여러분께 진심으로 감사드립니다! 여러분의 사랑에 보답하기 위해 특별한 혜택을 준비했어요!\n\n로켓배송을 사랑하는 여러분께 최고의 혜택으로 보답하겠습니다!\n\n🎁 브랜드모아 회원님들만을 위한 스페셜 혜택:\n• 로켓배송 무료 이용권 1개월\n• 전 상품 10% 할인 쿠폰\n• 매월 10,000원 쿠폰 증정\n• 로켓프레시 30% 할인!\n\n여러분이 저희를 찾아주셔서 이렇게 뿌듯한 마음이에요! 앞으로도 빠르고 편리한 배송으로 보답하겠습니다! 📦\n\n함께해주셔서 진심으로 감사드립니다!\n\n- 쿠팡 전 임직원 일동 💙',
            userComments: [
              {
                userName: '로켓배송러',
                comment: '제가 요청한 쿠팡이!! 😭 로켓배송 무료 1개월이라니!! 쿠팡 찾아주셔서 고맙다는 말 진짜 감동이에요!',
                emoji: '🎉'
              },
              {
                userName: '쿠팡왕',
                comment: '매일 쿠팡으로 장보는데 10% 할인에 매월 만원 쿠폰까지!! 완전 대박!! 감사합니다 💙',
                emoji: '😍'
              },
              {
                userName: '주부B',
                comment: '로켓프레시 30% 할인 실화냐고요!! 신선식품 사는데 이런 혜택이!! 쿠팡 사랑해요!',
                emoji: '💕'
              },
              {
                userName: '직장인B',
                comment: '우리를 찾아줘서 고맙다는 메시지... 저야말로 감사하죠! 매일 쿠팡 애용할게요!',
                emoji: '🥰'
              },
              {
                userName: '육아맘',
                comment: '아기 용품 사는데 로켓배송 무료!! 진짜 디테일하게 준비해주셨네요 ㅠㅠ 감사합니다!',
                emoji: '🙏'
              }
            ]
          },
          {
            id: '7',
            brandName: '배달의민족',
            reason: '배민 주문 엄청 많이 하는데 포인트 적립되면 완전 대박! 치킨 시켜먹고 포인트도 받고 🍗',
            supporters: 300,
            goal: 300,
            category: '배달',
            createdAt: '2025-01-05',
            userName: '배민왕',
            hasSupported: true,
            status: 'completed',
            rewards: ['첫 주문 5,000원 할인 쿠폰', '매월 랜덤 쿠폰 3장', '포인트 2배 적립 이벤트', '신규 가입 시 10,000원 쿠폰'],
            brandMessage: '안녕하세요, 배달의민족입니다! 🙌💚\n\n300명이나 되는 고객님들이 저희를 찾아주시다니! 정말 기쁘고 감격스럽습니다. 이렇게 많은 분들이 배민을 원해주셔서 진심으로 감사드립니다! 🥹\n\n여러분의 뜨거운 사랑과 응원에 보답하고자, 특별한 혜택을 준비했습니다! 저희를 찾아주신 만큼, 더 큰 혜택으로 보답하겠습니다!\n\n✨ 브랜드모아 회원 여러분만을 위한 특별 혜택:\n• 첫 주문 즉시 5,000원 할인\n• 매월 랜덤 쿠폰 3장 선물\n• 포인트 2배 적립 이벤트\n• 신규 가입 시 10,000원 쿠폰까지!\n\n여러분이 저희를 불러주셔서 이렇게 행복할 수가 없네요! 앞으로 더 맛있는 배달 음식과 최고의 서비스로 보답하겠습니다! 💚\n\n함께해주셔서 진심으로 감사합니다!\n\n- 배달의민족 전 직원 일동 💚',
            userComments: [
              {
                userName: '치킨러버',
                comment: '와 대박!! 배민이 진짜 왔어요!!! 😭 매일 시켜먹는데 포인트까지 받을 수 있다니 완전 꿈만 같아요! 감사합니다 🍗💚',
                emoji: '🎉'
              },
              {
                userName: '야식왕',
                comment: '배민 관계자분들 너무 감사합니다!! 이렇게 좋은 혜택까지 주시다니 ㅠㅠ 진짜 찾아주셔서 기쁘다는 게 느껴져요! 매일 애용할게요! 💚',
                emoji: '😍'
              },
              {
                userName: '혼밥러',
                comment: '드디어 배민이다!! 메시지 읽고 눈물났어요 ㅠㅠ 우리를 찾아줘서 고맙다니... 저야말로 감사하죠! 포인트 2배 적립 완전 대박!!',
                emoji: '❤️'
              },
              {
                userName: '배민왕',
                comment: '제가 요청했는데 이렇게 진심 어린 메시지와 혜택을 주시다니...! 정말 감동이에요 😭 배민 사랑합니다! 앞으로도 쭉 함께할게요 💚',
                emoji: '🥰'
              },
              {
                userName: '직장인A',
                comment: '회사에서 매일 점심 배민으로 시키는데 이런 혜택이!! 팀원들한테 당장 공유해야겠어요! 배민 최고 👍',
                emoji: '🎊'
              },
              {
                userName: '학생B',
                comment: '용돈 아껴서 배민 자주 못 시켰는데 이제 쿠폰 받으면 더 자주 시킬 수 있겠다!! 배민 진짜 감사해요!',
                emoji: '🙏'
              }
            ]
          }
        ];
        setRequests(initialData);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
        console.log('✅ 브랜드 요청 데이터 로드 완료:', initialData.length);
    } catch (e) {
      console.error('브랜드 요청 로드 실패:', e);
    }
  };

  const handleSupport = async (id: string) => {
    try {
      const updatedRequests = requests.map(req => {
        if (req.id === id && !req.hasSupported) {
          const newSupporters = req.supporters + 1;
          const newStatus = newSupporters >= req.goal ? 'completed' : req.status;
          
          if (newStatus === 'completed') {
            Alert.alert(
              '🎉 목표 달성!',
              `${req.brandName}가 300명의 요청을 받았습니다!\n브랜드모아가 곧 ${req.brandName}에 연락하여 다양한 혜택을 준비하겠습니다!`,
              [{ text: '확인' }]
            );
          }
          
          return {
            ...req,
            supporters: newSupporters,
            hasSupported: true,
            status: newStatus
          };
        }
        return req;
      });
      
      setRequests(updatedRequests);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRequests));
    } catch (e) {
      console.error('공감 실패:', e);
    }
  };

  const handleSubmitRequest = async () => {
    if (!newBrandName.trim() || !newReason.trim() || !newCategory.trim()) {
      Alert.alert('알림', '모든 항목을 입력해주세요.');
      return;
    }

    const newRequest: BrandRequest = {
      id: Date.now().toString(),
      brandName: newBrandName,
      reason: newReason,
      supporters: 1,
      goal: 300,
      category: newCategory,
      createdAt: new Date().toISOString().split('T')[0],
      userName: '나',
      hasSupported: true,
      status: 'active',
      rewards: []
    };

    const updatedRequests = [newRequest, ...requests];
    setRequests(updatedRequests);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRequests));

    setNewBrandName('');
    setNewReason('');
    setNewCategory('');
    setShowNewRequest(false);

    Alert.alert('🎉 요청 완료!', '브랜드 요청이 등록되었습니다!\n다른 유저들이 함께 공감하면 더 빨리 영입할 수 있어요!');
  };

  const getFilteredRequests = () => {
    if (selectedTab === 'hot') {
      return [...requests].sort((a, b) => b.supporters - a.supporters);
    } else if (selectedTab === 'new') {
      return [...requests].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      return requests.filter(r => r.status === 'completed');
    }
  };

  const getProgressPercentage = (supporters: number, goal: number) => {
    return Math.min((supporters / goal) * 100, 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return { text: '✅ 달성', color: '#4CAF50' };
      case 'contacted':
        return { text: '📞 협의중', color: '#FF9800' };
      default:
        return { text: '🔥 진행중', color: '#4A90E2' };
    }
  };

  const handleShare = async (request: BrandRequest, platform: string) => {
    const shareMessage = `🎉 ${request.brandName}가 브랜드모아에 입점했어요!\n\n✨ 특별 혜택:\n${request.rewards?.map(r => `• ${r}`).join('\n')}\n\n지금 브랜드모아에서 확인하세요! 💚`;

    try {
      switch (platform) {
        case 'kakao':
        case 'band':
        case 'facebook':
        case 'instagram':
        case 'twitter':
          // 모든 SNS에서 네이티브 공유 기능 사용
          await Share.share({
            message: shareMessage,
            title: `${request.brandName} 특별 혜택 🎁`
          });
          break;
        default:
          await Share.share({
            message: shareMessage,
          });
      }
    } catch (error) {
      console.error('공유 실패:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>브랜드 요청하기</Text>
        <TouchableOpacity onPress={() => setShowNewRequest(true)}>
          <Ionicons name="add-circle" size={28} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      {/* 안내 배너 */}
      <View style={styles.infoBanner}>
        <Text style={styles.infoBannerTitle}>🎯 원하는 브랜드를 함께 불러요!</Text>
        <Text style={styles.infoBannerText}>
          300명이 모이면 브랜드모아가 해당 브랜드를 영입합니다!{'\n'}
          영입 성공 시 특별 혜택도 받을 수 있어요 🎁
        </Text>
      </View>

      {/* 탭 */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, selectedTab === 'hot' && styles.tabActive]}
          onPress={() => setSelectedTab('hot')}
        >
          <Text style={[styles.tabText, selectedTab === 'hot' && styles.tabTextActive]}>
            🔥 인기순
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, selectedTab === 'new' && styles.tabActive]}
          onPress={() => setSelectedTab('new')}
        >
          <Text style={[styles.tabText, selectedTab === 'new' && styles.tabTextActive]}>
            🆕 최신순
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, selectedTab === 'completed' && styles.tabActive]}
          onPress={() => setSelectedTab('completed')}
        >
          <Text style={[styles.tabText, selectedTab === 'completed' && styles.tabTextActive]}>
            ✅ 달성
          </Text>
        </TouchableOpacity>
      </View>

      {/* 브랜드 요청 목록 */}
      <ScrollView style={styles.content}>
        {getFilteredRequests().map((request) => {
          const progress = getProgressPercentage(request.supporters, request.goal);
          const statusBadge = getStatusBadge(request.status);
          
          return (
            <View key={request.id} style={styles.requestCard}>
              {/* 상단 */}
              <View style={styles.requestHeader}>
                <View style={styles.requestHeaderLeft}>
                  <Text style={styles.brandName}>{request.brandName}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusBadge.color }]}>
                    <Text style={styles.statusBadgeText}>{statusBadge.text}</Text>
                  </View>
                </View>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{request.category}</Text>
                </View>
              </View>

              {/* 이유 */}
              <Text style={styles.reason}>{request.reason}</Text>

              {/* 작성자 */}
              <Text style={styles.author}>by {request.userName}</Text>

              {/* 진행률 */}
              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressText}>
                    {request.supporters}/{request.goal}명
                  </Text>
                  <Text style={styles.progressPercentage}>{progress.toFixed(0)}%</Text>
                </View>
                <View style={styles.progressBarBg}>
                  <View 
                    style={[
                      styles.progressBarFill, 
                      { 
                        width: `${progress}%`,
                        backgroundColor: request.status === 'completed' ? '#4CAF50' : '#4A90E2'
                      }
                    ]} 
                  />
                </View>
              </View>

              {/* 광고주 메시지 (달성 탭에서만) */}
              {selectedTab === 'completed' && request.status === 'completed' && request.brandMessage && (
                <View style={styles.brandMessageContainer}>
                  <View style={styles.brandMessageHeader}>
                    <Ionicons name="megaphone" size={20} color="#4A90E2" />
                    <Text style={styles.brandMessageTitle}>{request.brandName}로부터 메시지가 도착했어요!</Text>
                  </View>
                  <View style={styles.brandMessageBody}>
                    <Text style={styles.brandMessageText}>{request.brandMessage}</Text>
                  </View>
                </View>
              )}

              {/* 혜택 (달성 탭에서만) */}
              {selectedTab === 'completed' && request.status === 'completed' && request.rewards && request.rewards.length > 0 && (
                <View style={styles.rewardsContainer}>
                  <Text style={styles.rewardsTitle}>🎁 특별 혜택</Text>
                  <Text style={styles.rewardsSubtitle}>여러분을 위한 감사의 마음을 담았어요</Text>
                  {request.rewards.map((reward, idx) => (
                    <View key={idx} style={styles.rewardItemContainer}>
                      <Ionicons name="gift" size={16} color="#FF6B6B" />
                      <Text style={styles.rewardItem}>{reward}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* MOA 들의 반응 (달성 탭에서만) */}
              {selectedTab === 'completed' && request.status === 'completed' && request.userComments && request.userComments.length > 0 && (
                <View style={styles.commentsContainer}>
                  <View style={styles.commentsHeader}>
                    <Ionicons name="chatbubbles" size={18} color="#4A90E2" />
                    <Text style={styles.commentsTitle}>MOA 들의 반응</Text>
                  </View>
                  {request.userComments.map((comment, idx) => (
                    <View key={idx} style={styles.commentItem}>
                      <Text style={styles.commentEmoji}>{comment.emoji}</Text>
                      <View style={styles.commentContent}>
                        <Text style={styles.commentUserName}>{comment.userName}</Text>
                        <Text style={styles.commentText}>{comment.comment}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {/* SNS 공유 (달성 탭에서만) */}
              {selectedTab === 'completed' && request.status === 'completed' && (
                <View style={styles.shareContainer}>
                  <Text style={styles.shareTitle}>✨ 친구들에게 혜택 알려주기</Text>
                  <View style={styles.snsButtons}>
                    <TouchableOpacity 
                      style={[styles.snsButton, { backgroundColor: '#FEE500' }]}
                      onPress={() => handleShare(request, 'kakao')}
                    >
                      <View style={styles.snsIconWrapper}>
                        <Ionicons name="chatbubble" size={26} color="#3C1E1E" />
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.snsButton, { backgroundColor: '#00C73C' }]}
                      onPress={() => handleShare(request, 'band')}
                    >
                      <View style={styles.snsIconWrapper}>
                        <Ionicons name="musical-note" size={26} color="#FFF" />
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.snsButton, { backgroundColor: '#1877F2' }]}
                      onPress={() => handleShare(request, 'facebook')}
                    >
                      <View style={styles.snsIconWrapper}>
                        <Ionicons name="logo-facebook" size={26} color="#FFF" />
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.snsButton, { backgroundColor: '#E1306C' }]}
                      onPress={() => handleShare(request, 'instagram')}
                    >
                      <View style={styles.snsIconWrapper}>
                        <Ionicons name="logo-instagram" size={26} color="#FFF" />
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.snsButton, { backgroundColor: '#1DA1F2' }]}
                      onPress={() => handleShare(request, 'twitter')}
                    >
                      <View style={styles.snsIconWrapper}>
                        <Ionicons name="logo-twitter" size={26} color="#FFF" />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* 공감 버튼 */}
              <TouchableOpacity 
                style={[
                  styles.supportButton,
                  request.hasSupported && styles.supportButtonActive
                ]}
                onPress={() => !request.hasSupported && handleSupport(request.id)}
                disabled={request.hasSupported}
              >
                <Ionicons 
                  name={request.hasSupported ? "heart" : "heart-outline"} 
                  size={20} 
                  color={request.hasSupported ? "#FFF" : "#4A90E2"} 
                />
                <Text style={[
                  styles.supportButtonText,
                  request.hasSupported && styles.supportButtonTextActive
                ]}>
                  {request.hasSupported ? '공감했어요' : '나도 원해요!'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {getFilteredRequests().length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="file-tray-outline" size={64} color="#DDD" />
            <Text style={styles.emptyStateText}>아직 요청이 없어요</Text>
            <Text style={styles.emptyStateSubtext}>첫 번째 브랜드를 요청해보세요!</Text>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 새 요청 모달 */}
      <Modal
        visible={showNewRequest}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowNewRequest(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>브랜드 요청하기</Text>
              <TouchableOpacity onPress={() => setShowNewRequest(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.inputLabel}>브랜드명 *</Text>
              <TextInput
                style={styles.input}
                placeholder="예: 무신사, 컬리, 올리브영"
                value={newBrandName}
                onChangeText={setNewBrandName}
              />

              <Text style={styles.inputLabel}>카테고리 *</Text>
              <TextInput
                style={styles.input}
                placeholder="예: 패션, 식품, 뷰티"
                value={newCategory}
                onChangeText={setNewCategory}
              />

              <Text style={styles.inputLabel}>요청 이유 *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="이 브랜드를 왜 원하시나요? 다른 유저들도 공감할 수 있게 구체적으로 작성해주세요!"
                value={newReason}
                onChangeText={setNewReason}
                multiline
                numberOfLines={4}
              />

              <View style={styles.tipBox}>
                <Ionicons name="bulb" size={20} color="#FF9800" />
                <Text style={styles.tipText}>
                  매력적인 이유를 작성하면 더 많은 유저들이 공감해요!
                </Text>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowNewRequest(false)}
              >
                <Text style={styles.cancelButtonText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.submitButton}
                onPress={handleSubmitRequest}
              >
                <Text style={styles.submitButtonText}>요청하기</Text>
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
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  infoBanner: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
  },
  infoBannerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  infoBannerText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#4A90E2',
  },
  tabText: {
    fontSize: 15,
    color: '#999',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  requestCard: {
    backgroundColor: '#FFF',
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  requestHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeText: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: 'bold',
  },
  categoryBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  reason: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 8,
  },
  author: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  progressPercentage: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  brandMessageContainer: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  brandMessageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandMessageTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginLeft: 8,
  },
  brandMessageBody: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 8,
  },
  brandMessageText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  rewardsContainer: {
    backgroundColor: '#FFF3E0',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  rewardsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 4,
  },
  rewardsSubtitle: {
    fontSize: 13,
    color: '#F57C00',
    marginBottom: 12,
  },
  rewardItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  rewardItem: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    fontWeight: '500',
    flex: 1,
  },
  commentsContainer: {
    backgroundColor: '#F3E5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#BA68C8',
  },
  commentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  commentsTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginLeft: 8,
  },
  commentItem: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  commentEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentUserName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  shareContainer: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  shareTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  snsButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 4,
  },
  snsButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    minHeight: 50,
  },
  snsIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#4A90E2',
    backgroundColor: '#FFF',
  },
  supportButtonActive: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  supportButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginLeft: 8,
  },
  supportButtonTextActive: {
    color: '#FFF',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
    fontWeight: '600',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#BBB',
    marginTop: 8,
  },
  bottomSpacing: {
    height: 100,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalBody: {
    padding: 20,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  tipText: {
    fontSize: 13,
    color: '#F57C00',
    marginLeft: 8,
    flex: 1,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  submitButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
});

