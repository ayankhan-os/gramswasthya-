import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function MedicineScannerScreen() {
  const [image, setImage] = useState(null);
  const [medicineInfo, setMedicineInfo] = useState('');

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      // Simulate medicine recognition
      setMedicineInfo('💊 Paracetamol 500mg\nUsed for: Fever, pain\nDosage: 1 tablet every 6 hours');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Medicine Scanner</Text>
      <Text style={styles.subtitle}>Point camera at medicine strip</Text>
      
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>📸 Open Camera</Text>
      </TouchableOpacity>
      
      {image && <Image source={{ uri: image }} style={styles.image} />}
      
      {medicineInfo ? (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{medicineInfo}</Text>
        </View>
      ) : null}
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
    marginBottom: 30,
    color: '#666',
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
