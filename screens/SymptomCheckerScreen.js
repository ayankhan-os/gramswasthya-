import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function SymptomCheckerScreen() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState('');

  const checkSymptoms = () => {
    // Simple offline AI simulation
    const s = symptoms.toLowerCase();
    if (s.includes('fever') && s.includes('cough')) {
      setResult('🤒 Possible: Cold or Flu. Rest and drink water.');
    } else if (s.includes('headache')) {
      setResult('🤕 Possible: Tension headache. Rest in dark room.');
    } else if (s.includes('stomach')) {
      setResult('🫄 Possible: Indigestion. Eat light food.');
    } else {
      setResult('✅ No serious symptoms detected. Consult doctor if persists.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Symptom Checker</Text>
      <Text style={styles.label}>Describe your symptoms (in English/Hindi/Gujarati):</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="e.g., fever, cough, headache"
        value={symptoms}
        onChangeText={setSymptoms}
      />
      <TouchableOpacity style={styles.button} onPress={checkSymptoms}>
        <Text style={styles.buttonText}>Check Symptoms</Text>
      </TouchableOpacity>
      {result ? <Text style={styles.result}>{result}</Text> : null}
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
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: 'center',
    color: '#27ae60',
  },
});
