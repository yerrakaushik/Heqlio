import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { toggleSilentMode } from '../store/healthSlice';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../services/supabaseClient';

export default function SettingsScreen({ navigation }) {
  const dispatch = useDispatch();
  const { isSilentMode } = useSelector(state => state.health);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    dispatch(logout());
  };

  const SettingRow = ({ icon, title, value, type = 'link', onPress, onToggle }) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} disabled={type === 'toggle'}>
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <Text style={styles.settingTitle}>{title}</Text>
      </View>
      {type === 'toggle' ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#E5E7EB', true: colors.primary }}
          thumbColor={colors.surface}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color={colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Device</Text>
        <View style={styles.card}>
          <SettingRow 
            icon="volume-mute" 
            title="Silent Mode" 
            type="toggle" 
            value={isSilentMode} 
            onToggle={() => dispatch(toggleSilentMode())} 
          />
          <View style={styles.divider} />
          <SettingRow icon="bluetooth" title="Pair Wristband" onPress={() => {}} />
        </View>
        <Text style={styles.helpText}>Silent mode mutes the wristband buzzer. Alerts to family will still go through.</Text>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          <SettingRow icon="person" title="Patient Profile" onPress={() => navigation.navigate('PatientProfile')} />
          <View style={styles.divider} />
          <SettingRow icon="notifications" title="Notification Preferences" onPress={() => {}} />
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={colors.accent} style={{ marginRight: 10 }} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, paddingBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold' },
  backBtn: { padding: 5 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.textSecondary, marginBottom: 10, marginLeft: 5, textTransform: 'uppercase' },
  card: { backgroundColor: colors.surface, borderRadius: 15, paddingHorizontal: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1, marginBottom: 10 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15 },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  settingTitle: { fontSize: 16, color: colors.textPrimary, fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginLeft: 50 },
  helpText: { fontSize: 12, color: colors.textSecondary, marginBottom: 25, marginLeft: 5, lineHeight: 18 },
  logoutBtn: { flexDirection: 'row', backgroundColor: '#FFEBEE', borderRadius: 15, padding: 15, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  logoutText: { color: colors.accent, fontSize: 16, fontWeight: 'bold' },
});
