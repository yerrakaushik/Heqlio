import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { mockAlerts } from '../utils/mockData';

export default function AlertsScreen({ navigation }) {
  const renderItem = ({ item }) => {
    const isCritical = item.severity === 'critical';
    const iconColor = isCritical ? colors.accent : colors.warning;
    const bgColor = isCritical ? '#FFEBEE' : '#FFF3E0';

    return (
      <TouchableOpacity 
        style={styles.alertCard}
        onPress={() => isCritical && navigation.navigate('Emergency', { alert: item })}
      >
        <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
          <Ionicons name={isCritical ? 'warning' : 'alert-circle'} size={24} color={iconColor} />
        </View>
        <View style={styles.alertInfo}>
          <Text style={styles.alertTitle}>{item.type.replace(/_/g, ' ').toUpperCase()}</Text>
          <Text style={styles.alertMessage}>{item.message}</Text>
          <Text style={styles.alertTime}>{item.time}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alerts</Text>
      </View>
      <FlatList
        data={mockAlerts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, paddingBottom: 20 },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  listContainer: { padding: 20 },
  alertCard: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 15, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  iconContainer: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  alertInfo: { flex: 1 },
  alertTitle: { fontSize: 14, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 4 },
  alertMessage: { fontSize: 14, color: colors.textSecondary, marginBottom: 6 },
  alertTime: { fontSize: 12, color: colors.textSecondary, opacity: 0.7 },
});
