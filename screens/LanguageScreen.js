import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function LanguageScreen() {
  const [currentLang, setCurrentLang] = useState('English');

  const setLanguage = (lang) => {
    setCurrentLang(lang);
    // In a real app, this would update app-wide language
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Language</Text>
      
      <TouchableOpacity 
        style={[styles.langButton, currentLang === 'English' && styles.selected]} 
        onPress={() => setLanguage('English')}
      >
        <Text style={styles.langText}>🇬🇧 English</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.langButton, currentLang === 'Hindi' && styles.selected]} 
        onPress={() => setLanguage('Hindi')}
      >
        <Text style={styles.langText}>🇮🇳 हिन्दी (Hindi)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.langButton, currentLang === 'Gujarati' && styles.selected]} 
        onPress={() => setLanguage('Gujarati')}
      >
        <Text style={styles.langText}>🇮🇳 ગુજરાતી (Gujarati)</Text>
      </TouchableOpacity>
      
      <Text style={styles.current}>Current: {currentLang}</Text>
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
    marginBottom: 30,
  },
  langButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: '#3498db',
    backgroundColor: '#e6f3ff',
  },
  langText: {
    fontSize: 18,
  },
  current: {
    marginTop: 30,
    fontSize: 16,
    color: '#666',
  },
});
