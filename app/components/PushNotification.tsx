import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Animated,
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePoints } from '../_contexts/PointContext';

const { width } = Dimensions.get('window');

interface PushNotificationProps {
  onClose: () => void;
}

export default function PushNotification({ onClose }: PushNotificationProps) {
  const { updatePoints } = usePoints();
  const [slideAnim] = useState(new Animated.Value(200)); // 하단에서 시작
  const [currentNotification, setCurrentNotification] = useState(0);

  const notifications = [
    {
      id: 1,
      title: '☕ 점심시간이에요!',
      message: '커피 브랜드 찍고 50P 받기',
      brand: '스타벅스',
      points: 50,
      icon: 'cafe-outline',
      color: '#00704A',
      action: '미션 참여하기'
    },
    {
      id: 2,
      title: '🍗 퇴근시간이 다 되어가네요~!',
      message: '치킨 시키고 100P 받기',
      brand: '교촌치킨',
      points: 100,
      coupon: '10% 할인쿠폰 제공',
      icon: 'restaurant-outline',
      color: '#FF6B00',
      action: '주문하러 가기'
    }
  ];

  useEffect(() => {
    // 10초 후 첫 번째 알림 표시
    const firstTimer = setTimeout(() => {
      showNotification();
    }, 10000);
    
    // 20초 후 두 번째 알림 표시
    const secondTimer = setTimeout(() => {
      if (currentNotification === 0) {
        setCurrentNotification(1);
        showNotification();
      }
    }, 20000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(secondTimer);
    };
  }, [currentNotification]);

  const showNotification = () => {
    Animated.sequence([
      Animated.timing(slideAnim, {
        toValue: -20, // 하단에서 위로 올라와서 고정
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.delay(5000),
      Animated.timing(slideAnim, {
        toValue: 200, // 다시 하단으로 내려감
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (currentNotification === 1) {
        onClose();
      }
    });
  };

  const handleNotificationPress = (notification: any) => {
    Alert.alert(
      `🎉 ${notification.brand} 미션!`,
      `${notification.message}\n${notification.coupon ? `\n🎁 ${notification.coupon}` : ''}`,
      [
        {
          text: '나중에',
          style: 'cancel',
        },
        {
          text: notification.action,
          onPress: () => {
            updatePoints(notification.points, notification.title, 'event');
            Alert.alert(
              '미션 완료! 🎉',
              `${notification.points}P가 지급되었습니다!${notification.coupon ? `\n${notification.coupon}이 적용되었어요!` : ''}`,
              [{ text: '확인' }]
            );
          }
        }
      ]
    );
  };

  const notification = notifications[currentNotification];

  return (
    <Animated.View
      style={[
        styles.notificationContainer,
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <TouchableOpacity
        style={[styles.notification, { borderLeftColor: notification.color }]}
        onPress={() => handleNotificationPress(notification)}
        activeOpacity={0.9}
      >
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <View style={[styles.iconContainer, { backgroundColor: notification.color }]}>
              <Ionicons name={notification.icon as any} size={16} color="#FFFFFF" />
            </View>
            <View style={styles.notificationInfo}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationMessage}>{notification.message}</Text>
              {notification.coupon && (
                <Text style={styles.notificationCoupon}>🎁 {notification.coupon}</Text>
              )}
            </View>
                         <View style={styles.pointsBadge}>
               <Text style={styles.pointsText}>{notification.points}P</Text>
             </View>
           </View>
           
           {/* 닫기 버튼 */}
           <TouchableOpacity 
             style={styles.closeButton}
             onPress={onClose}
             hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
           >
             <Ionicons name="close" size={16} color="#999" />
           </TouchableOpacity>
          
          <View style={styles.brandInfo}>
            <Text style={styles.brandName}>{notification.brand}</Text>
            <Text style={styles.actionText}>{notification.action} →</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  notificationContainer: {
    position: 'absolute',
    bottom: 100, // 하단에서 100px 위에 위치
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: 16,
  },
  notification: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  notificationContent: {
    gap: 12,
    paddingRight: 40, // 닫기 버튼 공간 확보
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationInfo: {
    flex: 1,
    gap: 4,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    lineHeight: 18,
  },
  notificationMessage: {
    fontSize: 13,
    color: '#666',
    lineHeight: 16,
  },
  notificationCoupon: {
    fontSize: 11,
    color: '#FF6B00',
    fontWeight: '500',
    marginTop: 2,
  },
  pointsBadge: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  pointsText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  brandInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  brandName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A90E2',
  },
  actionText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 4,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
});
