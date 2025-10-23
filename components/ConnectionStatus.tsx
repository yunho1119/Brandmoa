import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ConnectionStatusProps {
  onReconnect?: () => void;
}

export default function ConnectionStatus({ onReconnect }: ConnectionStatusProps) {
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // 연결 상태 체크
    const checkConnection = () => {
      // 간단한 연결 상태 체크 (실제로는 더 복잡한 로직이 필요)
      const now = new Date();
      setLastUpdate(now);
      
      // 임시: 랜덤하게 연결 상태 시뮬레이션
      const connectionCheck = Math.random() > 0.1; // 90% 연결 성공률
      setIsConnected(connectionCheck);
    };

    // 5초마다 연결 상태 체크
    const interval = setInterval(checkConnection, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const handleReconnect = () => {
    console.log('🔄 수동 재연결 시도...');
    if (onReconnect) {
      onReconnect();
    }
    setIsConnected(true);
  };

  if (isConnected) {
    return (
      <View style={styles.connectedContainer}>
        <Ionicons name="wifi" size={16} color="#4CAF50" />
        <Text style={styles.connectedText}>연결됨</Text>
        <Text style={styles.timeText}>
          {lastUpdate.toLocaleTimeString()}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.disconnectedContainer}>
      <View style={styles.statusRow}>
        <Ionicons name="wifi-outline" size={16} color="#F44336" />
        <Text style={styles.disconnectedText}>연결 끊김</Text>
      </View>
      <TouchableOpacity style={styles.reconnectButton} onPress={handleReconnect}>
        <Ionicons name="refresh" size={14} color="#fff" />
        <Text style={styles.reconnectText}>재연결</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  connectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },
  disconnectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectedText: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  disconnectedText: {
    color: '#F44336',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  timeText: {
    color: '#4CAF50',
    fontSize: 10,
    marginLeft: 8,
    opacity: 0.8,
  },
  reconnectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  reconnectText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
});



































