import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function HealthSummaryCard({ steps, calories, activeHours, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <View style={styles.item}>
          <View style={[styles.iconWrap, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="footsteps" size={20} color="#1976D2" />
          </View>
          <Text style={styles.value}>{steps}</Text>
          <Text style={styles.label}>Steps</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.item}>
          <View style={[styles.iconWrap, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="flame" size={20} color="#F57C00" />
          </View>
          <Text style={styles.value}>{calories}</Text>
          <Text style={styles.label}>kcal</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.item}>
          <View style={[styles.iconWrap, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="time" size={20} color="#388E3C" />
          </View>
          <Text style={styles.value}>{activeHours}h</Text>
          <Text style={styles.label}>Active</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  item: { alignItems: 'center', flex: 1 },
  iconWrap: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  value: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary },
  label: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  divider: { width: 1, height: 40, backgroundColor: '#F3F4F6' },
});
