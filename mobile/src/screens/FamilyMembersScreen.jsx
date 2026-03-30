import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

const mockFamily = [
  { id: '1', name: 'Ravi (Son)', phone: '+91 98765 43213', isPrimary: true, sms: true, push: true },
  { id: '2', name: 'Priya (Daughter)', phone: '+91 98765 43214', isPrimary: false, sms: true, push: false },
];

export default function FamilyMembersScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.memberCard}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.memberInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.memberName}>{item.name}</Text>
          {item.isPrimary && <View style={styles.primaryBadge}><Text style={styles.primaryText}>Primary</Text></View>}
        </View>
        <Text style={styles.memberPhone}>{item.phone}</Text>
        <View style={styles.notificationToggles}>
          <View style={styles.toggle}>
            <Ionicons name="chatbubble" size={14} color={item.sms ? colors.success : colors.textSecondary} />
            <Text style={[styles.toggleText, { color: item.sms ? colors.success : colors.textSecondary }]}>SMS</Text>
          </View>
          <View style={styles.toggle}>
            <Ionicons name="notifications" size={14} color={item.push ? colors.success : colors.textSecondary} />
            <Text style={[styles.toggleText, { color: item.push ? colors.success : colors.textSecondary }]}>Push</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Family Members</Text>
      </View>
      
      <FlatList
        data={mockFamily}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
      
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={30} color={colors.surface} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, paddingBottom: 20 },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  listContainer: { padding: 20 },
  memberCard: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 15, padding: 15, marginBottom: 15, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: colors.surface, fontSize: 20, fontWeight: 'bold' },
  memberInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  memberName: { fontSize: 16, fontWeight: 'bold', color: colors.textPrimary, marginRight: 10 },
  primaryBadge: { backgroundColor: '#E3F2FD', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  primaryText: { color: '#1976D2', fontSize: 10, fontWeight: 'bold' },
  memberPhone: { fontSize: 14, color: colors.textSecondary, marginBottom: 10 },
  notificationToggles: { flexDirection: 'row' },
  toggle: { flexDirection: 'row', alignItems: 'center', marginRight: 15, backgroundColor: '#F3F4F6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  toggleText: { fontSize: 12, marginLeft: 4, fontWeight: '500' },
  fab: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
});
