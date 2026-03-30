import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function AlertBanner({ alert, onPress }) {
  if (!alert) return null;

  return (
    <TouchableOpacity style={styles.banner} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Ionicons name="warning" size={24} color={colors.surface} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{alert.type === 'fall' ? 'FALL DETECTED' : 'CRITICAL ALERT'}</Text>
        <Text style={styles.message} numberOfLines={2}>{alert.message}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.surface} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', backgroundColor: colors.accent, borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: colors.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5, marginBottom: 20 },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  content: { flex: 1 },
  title: { color: colors.surface, fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  message: { color: colors.surface, fontSize: 13, opacity: 0.9 },
});
