import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface BottomNavigationProps {
  activeTab: 'home' | 'mybrand' | 'store';
}

export default function BottomNavigation({ activeTab }: BottomNavigationProps) {
  return (
    <View style={styles.bottomNavigation}>
      <TouchableOpacity 
        style={styles.navItem}
        onPress={() => router.push('/home')}
      >
        <Ionicons 
          name="home" 
          size={24} 
          color={activeTab === 'home' ? '#4A90E2' : '#999'} 
        />
        <Text style={[
          styles.navText, 
          activeTab === 'home' && styles.navTextActive
        ]}>
          홈
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.navItem}
        onPress={() => router.push('/my-brand')}
      >
        <Ionicons 
          name="heart" 
          size={24} 
          color={activeTab === 'mybrand' ? '#4A90E2' : '#999'} 
        />
        <Text style={[
          styles.navText, 
          activeTab === 'mybrand' && styles.navTextActive
        ]}>
          MyBrand
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.navItem}
        onPress={() => Linking.openURL('https://point.pay.naver.com/pc/mission-detail?dataType=category&pageKey=shopping&rankType=RANDOM_DAILY&sortCompletedAdToLast=false&mssCode=nvshopping')}
      >
        <Ionicons name="storefront" size={24} color={activeTab === 'store' ? '#4A90E2' : '#999'} />
        <Text style={[
          styles.navText, 
          activeTab === 'store' && styles.navTextActive
        ]}>
          스토어
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingVertical: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  navText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  navTextActive: {
    color: '#4A90E2',
    fontWeight: '600',
  },
});
