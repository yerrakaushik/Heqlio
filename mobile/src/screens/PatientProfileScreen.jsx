import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { mockPatients } from '../utils/mockData';

export default function PatientProfileScreen() {
  const patient = mockPatients[0];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Patient Profile</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={colors.surface} />
          </View>
          <Text style={styles.name}>{patient.name}</Text>
          <Text style={styles.subtitle}>Age: {patient.age} | Blood: {patient.blood_group}</Text>
        </View>

        <Text style={styles.sectionTitle}>Medical History</Text>
        <View style={styles.card}>
          <Text style={styles.text}>• Hypertension</Text>
          <Text style={styles.text}>• Diabetes</Text>
        </View>

        <Text style={styles.sectionTitle}>Device Information</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Device ID:</Text>
            <Text style={styles.value}>DEV-001</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Battery:</Text>
            <Text style={styles.value}>{patient.device_battery}%</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status:</Text>
            <Text style={[styles.value, { color: colors.success }]}>Active</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, paddingBottom: 20 },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  content: { padding: 20 },
  profileCard: { backgroundColor: colors.surface, borderRadius: 20, padding: 30, alignItems: 'center', shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, marginBottom: 25 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary },
  subtitle: { fontSize: 16, color: colors.textSecondary, marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 15 },
  card: { backgroundColor: colors.surface, borderRadius: 15, padding: 20, marginBottom: 25, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  text: { fontSize: 16, color: colors.textPrimary, marginBottom: 10, lineHeight: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  label: { fontSize: 16, color: colors.textSecondary },
  value: { fontSize: 16, fontWeight: 'bold', color: colors.textPrimary },
});
