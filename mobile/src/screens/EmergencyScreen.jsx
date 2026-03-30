import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { triggerEmergency } from '../services/emergencyService';
import { useSelector } from 'react-redux';

const { width, height } = Dimensions.get('window');

export default function EmergencyScreen({ route, navigation }) {
  const { patientId } = useSelector(state => state.auth);
  const fallEvent = route.params?.fallEvent;
  const alertData = route.params?.alert;
  
  const [location, setLocation] = useState({
    latitude: fallEvent?.location_lat || 12.9716,
    longitude: fallEvent?.location_lng || 77.5946,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  const [sosLoading, setSosLoading] = useState(false);

  const handleSOS = async () => {
    setSosLoading(true);
    const result = await triggerEmergency(patientId);
    setSosLoading(false);
    
    if (result.success) {
      Alert.alert('SOS Sent', 'Emergency contacts and nearby hospitals have been notified.');
      if (result.lat && result.lng) {
        setLocation({ ...location, latitude: result.lat, longitude: result.lng });
      }
    } else {
      Alert.alert('SOS Failed', 'Could not send SOS. Please call emergency services directly.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color={colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency</Text>
        <View style={{ width: 28 }} />
      </View>

      {(fallEvent || alertData) && (
        <View style={styles.alertBanner}>
          <Ionicons name="warning" size={30} color={colors.surface} />
          <View style={styles.alertTextContainer}>
            <Text style={styles.alertTitle}>
              {fallEvent ? 'FALL DETECTED' : alertData?.type.replace(/_/g, ' ').toUpperCase()}
            </Text>
            <Text style={styles.alertDesc}>
              {fallEvent ? 'Patient may need immediate assistance.' : alertData?.message}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.mapContainer}>
        <MapView style={styles.map} region={location}>
          <Marker coordinate={location} title="Patient Location" pinColor={colors.accent} />
          {/* Mock Hospital */}
          <Marker 
            coordinate={{ latitude: location.latitude + 0.01, longitude: location.longitude + 0.01 }} 
            title="City Hospital" 
            pinColor="blue" 
          />
        </MapView>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={[styles.sosButton, sosLoading && styles.sosButtonDisabled]} 
          onPress={handleSOS}
          disabled={sosLoading}
        >
          <View style={styles.sosInner}>
            <Text style={styles.sosText}>{sosLoading ? 'SENDING...' : 'SOS'}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.rowActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="call" size={24} color="#388E3C" />
            </View>
            <Text style={styles.actionText}>Call Ambulance</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="people" size={24} color="#1976D2" />
            </View>
            <Text style={styles.actionText}>Call Family</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.accent, padding: 20, paddingTop: 60, paddingBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold' },
  backBtn: { padding: 5 },
  alertBanner: { backgroundColor: colors.accent, flexDirection: 'row', padding: 20, alignItems: 'center' },
  alertTextContainer: { marginLeft: 15, flex: 1 },
  alertTitle: { color: colors.surface, fontSize: 18, fontWeight: 'bold' },
  alertDesc: { color: colors.surface, fontSize: 14, marginTop: 4, opacity: 0.9 },
  mapContainer: { flex: 1 },
  map: { width: '100%', height: '100%' },
  actionsContainer: { backgroundColor: colors.surface, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 30, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10, marginTop: -20 },
  sosButton: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(230, 57, 70, 0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  sosButtonDisabled: { opacity: 0.5 },
  sosInner: { width: 110, height: 110, borderRadius: 55, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', shadowColor: colors.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10, elevation: 8 },
  sosText: { color: colors.surface, fontSize: 28, fontWeight: 'bold' },
  rowActions: { flexDirection: 'row', width: '100%', justifyContent: 'space-around' },
  actionBtn: { alignItems: 'center' },
  actionIcon: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  actionText: { fontSize: 14, color: colors.textPrimary, fontWeight: '500' },
});
