import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function EmergencySOSScreen() {
  const [location, setLocation] = useState(null);
  const [sending, setSending] = useState(false);

  const sendSOS = async () => {
    setSending(true);
    
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission needed for SOS');
        setSending(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      
      // Simulate sending SMS
      Alert.alert(
        '🆘 SOS Sent',
        `Your location (${loc.coords.latitude}, ${loc.coords.longitude}) has been sent to emergency contacts.`
      );
    } catch (error) {
      Alert.alert('Error', 'Could not send SOS');
    }
    
    setSending(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <Text style={styles.subtitle}>One tap to alert family and health worker</Text>
      
      <TouchableOpacity 
        style={[styles.sosButton, sending && styles.disabled]} 
        onPress={sendSOS}
        disabled={sending}
      >
        <Text style={styles.sosText}>🆘 SOS</Text>
      </TouchableOpacity>
      
      {location && (
        <View style={styles.locationBox}>
          <Text style={styles.locationText}>
            Last location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
    color: '#666',
    textAlign: 'center',
  },
  sosButton: {
    backgroundColor: '#e74c3c',
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    elevation: 5,
  },
  sosText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.5,
  },
  locationBox: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  locationText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
