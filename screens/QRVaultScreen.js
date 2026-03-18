import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';

export default function QRVaultScreen() {
  const [healthData, setHealthData] = useState('');
  const [savedData, setSavedData] = useState('');
  const [qrValue, setQrValue] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('healthData');
    if (data) {
      setSavedData(data);
      setQrValue(data);
    }
  };

  const saveData = async () => {
    await AsyncStorage.setItem('healthData', healthData);
    setSavedData(healthData);
    setQrValue(healthData);
    alert('✅ Health data saved!');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>QR Health Vault</Text>
      
      <Text style={styles.label}>Enter your health details:</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Blood group, allergies, medications, etc."
        value={healthData}
        onChangeText={setHealthData}
      />
      
      <TouchableOpacity style={styles.button} onPress={saveData}>
        <Text style={styles.buttonText}>💾 Save to QR</Text>
      </TouchableOpacity>
      
      {qrValue ? (
        <View style={styles.qrContainer}>
          <Text style={styles.qrLabel}>Your QR Code:</Text>
          <QRCode value={qrValue} size={200} />
          <Text style={styles.note}>Show this to any doctor</Text>
        </View>
      ) : null}
      
      {savedData ? (
        <View style={styles.dataBox}>
          <Text style={styles.dataTitle}>Saved Health Data:</Text>
          <Text style={styles.dataText}>{savedData}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  qrLabel: {
    fontSize: 16,
    marginBottom: 10,
  },
  note: {
    marginTop: 10,
    color: '#666',
    fontStyle: 'italic',
  },
  dataBox: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dataTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  dataText: {
    fontSize: 14,
  },
});
