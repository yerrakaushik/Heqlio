import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { getStatusColor } from '../utils/healthCalculations';

export default function HeartRateCard({ bpm, spo2, lastUpdated, onPress }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const statusColor = getStatusColor(bpm);

  useEffect(() => {
    const duration = bpm > 0 ? (60000 / bpm) / 2 : 500; // Faster pulse for higher BPM
    
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration, useNativeDriver: true })
      ])
    ).start();
  }, [bpm]);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title}>Live Heart Rate</Text>
        <Text style={styles.time}>{lastUpdated ? new Date(lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Now'}</Text>
      </View>
      
      <View style={styles.content}>
        <Animated.View style={[styles.iconContainer, { transform: [{ scale: pulseAnim }] }]}>
          <Ionicons name="heart" size={60} color={statusColor} />
        </Animated.View>
        
        <View style={styles.dataContainer}>
          <View style={styles.bpmRow}>
            <Text style={[styles.bpmValue, { color: statusColor }]}>{bpm}</Text>
            <Text style={styles.bpmLabel}>BPM</Text>
          </View>
          <View style={styles.spo2Row}>
            <Ionicons name="water" size={16} color="#4A90E2" />
            <Text style={styles.spo2Text}>SpO2: {spo2}%</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, marginBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 16, fontWeight: 'bold', color: colors.textPrimary },
  time: { fontSize: 12, color: colors.textSecondary },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  iconContainer: { padding: 10 },
  dataContainer: { alignItems: 'flex-start' },
  bpmRow: { flexDirection: 'row', alignItems: 'baseline' },
  bpmValue: { fontSize: 48, fontWeight: 'bold' },
  bpmLabel: { fontSize: 16, color: colors.textSecondary, marginLeft: 5, fontWeight: '500' },
  spo2Row: { flexDirection: 'row', alignItems: 'center', marginTop: 5, backgroundColor: '#F0F8FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  spo2Text: { fontSize: 14, color: '#4A90E2', marginLeft: 5, fontWeight: '600' },
});
