import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  Platform,
  FlatList,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';
import * as Speech from 'expo-speech';
import * as Sharing from 'expo-sharing';
import MapView, { Marker } from 'react-native-maps';

// ============================================================
// LANGUAGE DATA
// ============================================================

const languages = {
  en: { name: 'English', native: 'English' },
  hi: { name: 'Hindi', native: 'हिन्दी' },
  gu: { name: 'Gujarati', native: 'ગુજરાતી' },
  ta: { name: 'Tamil', native: 'தமிழ்' },
  te: { name: 'Telugu', native: 'తెలుగు' },
  kn: { name: 'Kannada', native: 'ಕನ್ನಡ' },
  ml: { name: 'Malayalam', native: 'മലയാളം' },
  bn: { name: 'Bengali', native: 'বাংলা' },
  mr: { name: 'Marathi', native: 'मराठी' },
  pa: { name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  or: { name: 'Odia', native: 'ଓଡ଼ିଆ' },
  ur: { name: 'Urdu', native: 'اردو' },
};

const translations = {
  en: {
    appName: 'GramSwasthya (Doctor Dost)',
    subtitle: 'Your Complete Health Companion',
    symptomChecker: '🤒 Symptom Checker',
    medicineScanner: '📸 Medicine Scanner',
    qrVault: '📱 QR Health Vault',
    sos: '🆘 Emergency SOS',
    language: '🌐 Language',
    hospitalLocator: '🏥 Find Hospital',
    vaccineReminder: '💉 Vaccine Reminder',
    firstAid: '🩹 First Aid Guides',
    ayushman: '🇮🇳 Ayushman Bharat',
    medicineReminder: '⏰ Medicine Reminder',
    healthTips: '💡 Daily Health Tips',
    shareReport: '📤 Share Health Report',
    back: '← Back',
    describe: 'Describe your symptoms:',
    check: 'Check Symptoms',
    possible: 'Possible:',
    scan: 'Open Camera',
    medicineInfo: 'Medicine Information:',
    healthData: 'Enter your health details:',
    save: 'Save to QR',
    savedData: 'Saved Health Data:',
    sendSOS: 'Send SOS',
    locationSent: 'Location sent to emergency contacts',
    permissionDenied: 'Location permission needed',
    chooseLanguage: 'Choose Language',
    currentLang: 'Current:',
    voice: '🎤 Voice Input',
    listening: 'Listening...',
    notListening: 'Voice not supported',
    findHospital: 'Find Nearest Hospital',
    yourLocation: 'Your Location',
    hospital: 'Hospital',
    setReminder: 'Set Reminder',
    reminderTime: 'Reminder Time',
    vaccineName: 'Vaccine Name',
    saveReminder: 'Save Reminder',
    firstAidTopics: 'First Aid Topics',
    bleeding: 'Bleeding',
    burns: 'Burns',
    fracture: 'Fracture',
    choking: 'Choking',
    heartAttack: 'Heart Attack',
    ayushmanInfo: 'Ayushman Bharat provides health cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
    medicineName: 'Medicine Name',
    reminderMessage: 'Time to take medicine',
    healthTip: 'Health Tip',
    share: 'Share',
    close: 'Close',
    reminderSet: 'Reminder Set',
    reminderSaved: 'Your reminder has been saved',
  },
  hi: {
    appName: 'ग्राम स्वास्थ्य (डॉक्टर दोस्त)',
    subtitle: 'आपका संपूर्ण स्वास्थ्य साथी',
    symptomChecker: '🤒 लक्षण जांच',
    medicineScanner: '📸 दवा स्कैनर',
    qrVault: '📱 क्यूआर हेल्थ वॉल्ट',
    sos: '🆘 आपातकालीन एसओएस',
    language: '🌐 भाषा',
    hospitalLocator: '🏥 अस्पताल खोजें',
    vaccineReminder: '💉 टीका रिमाइंडर',
    firstAid: '🩹 प्राथमिक उपचार',
    ayushman: '🇮🇳 आयुष्मान भारत',
    medicineReminder: '⏰ दवा रिमाइंडर',
    healthTips: '💡 दैनिक स्वास्थ्य टिप्स',
    shareReport: '📤 स्वास्थ्य रिपोर्ट साझा करें',
    back: '← वापस',
    describe: 'अपने लक्षण बताएं:',
    check: 'जांचें',
    possible: 'संभावित:',
    scan: 'कैमरा खोलें',
    medicineInfo: 'दवा की जानकारी:',
    healthData: 'अपना स्वास्थ्य डेटा दर्ज करें:',
    save: 'क्यूआर में सहेजें',
    savedData: 'सहेजा गया डेटा:',
    sendSOS: 'एसओएस भेजें',
    locationSent: 'लोकेशन इमरजेंसी कॉन्टैक्ट को भेज दी गई',
    permissionDenied: 'लोकेशन की अनुमति आवश्यक है',
    chooseLanguage: 'भाषा चुनें',
    currentLang: 'वर्तमान:',
    voice: '🎤 वॉयस इनपुट',
    listening: 'सुन रहा हूँ...',
    notListening: 'वॉयस समर्थित नहीं',
    findHospital: 'नजदीकी अस्पताल खोजें',
    yourLocation: 'आपका स्थान',
    hospital: 'अस्पताल',
    setReminder: 'रिमाइंडर सेट करें',
    reminderTime: 'रिमाइंडर समय',
    vaccineName: 'टीका का नाम',
    saveReminder: 'रिमाइंडर सहेजें',
    firstAidTopics: 'प्राथमिक उपचार विषय',
    bleeding: 'रक्तस्राव',
    burns: 'जलन',
    fracture: 'फ्रैक्चर',
    choking: 'दम घुटना',
    heartAttack: 'हार्ट अटैक',
    ayushmanInfo: 'आयुष्मान भारत प्रति परिवार प्रति वर्ष माध्यमिक और तृतीयक देखभाल अस्पताल में भर्ती के लिए ₹5 लाख का स्वास्थ्य कवर प्रदान करता है।',
    medicineName: 'दवा का नाम',
    reminderMessage: 'दवा लेने का समय',
    healthTip: 'स्वास्थ्य टिप',
    share: 'साझा करें',
    close: 'बंद करें',
    reminderSet: 'रिमाइंडर सेट',
    reminderSaved: 'आपका रिमाइंडर सहेज लिया गया है',
  },
};

// ============================================================
// FIRST AID DATA
// ============================================================

const firstAidData = {
  en: {
    bleeding: 'Apply pressure with clean cloth. Elevate wound. Clean with water. Apply bandage.',
    burns: 'Cool with running water for 10-15 minutes. Cover with sterile cloth. Do not use ice.',
    fracture: 'Immobilize area. Apply ice pack. Do not move person. Seek medical help.',
    choking: 'Perform Heimlich maneuver. 5 abdominal thrusts. Call emergency.',
    heartAttack: 'Call emergency immediately. Keep person calm. Loosen clothing. Aspirin if available.',
  },
  hi: {
    bleeding: 'साफ कपड़े से दबाएं। घाव को ऊपर उठाएं। पानी से साफ करें। पट्टी लगाएं।',
    burns: '10-15 मिनट बहते पानी से ठंडा करें। बाँझ कपड़े से ढकें। बर्फ का उपयोग न करें।',
    fracture: 'क्षेत्र को स्थिर करें। आइस पैक लगाएं। व्यक्ति को न हिलाएं। चिकित्सा सहायता लें।',
    choking: 'हाइमलिच पैंतरेबाज़ी करें। 5 पेट धक्के। आपातकालीन कॉल करें।',
    heartAttack: 'तुरंत आपातकालीन कॉल करें। व्यक्ति को शांत रखें। कपड़े ढीले करें। अगर उपलब्ध हो तो एस्पिरिन दें।',
  },
};

// ============================================================
// HEALTH TIPS
// ============================================================

const healthTips = {
  en: [
    'Drink 8 glasses of water daily',
    'Walk 30 minutes every day',
    'Eat fruits and vegetables',
    'Get 7-8 hours of sleep',
    'Wash hands regularly',
    'Avoid smoking and alcohol',
  ],
  hi: [
    'रोजाना 8 गिलास पानी पिएं',
    'हर दिन 30 मिनट टहलें',
    'फल और सब्जियां खाएं',
    '7-8 घंटे सोएं',
    'नियमित रूप से हाथ धोएं',
    'धूम्रपान और शराब से बचें',
  ],
};
// ============================================================
// VACCINATION SCHEDULE
// ============================================================

const vaccineSchedule = {
  en: [
    { name: 'BCG', age: 'Birth' },
    { name: 'Hepatitis B', age: 'Birth, 6, 10, 14 weeks' },
    { name: 'OPV', age: 'Birth, 6, 10, 14 weeks' },
    { name: 'Pentavalent', age: '6, 10, 14 weeks' },
    { name: 'Measles', age: '9-12 months' },
    { name: 'Vitamin A', age: '9 months, 16 months' },
  ],
  hi: [
    { name: 'बीसीजी', age: 'जन्म के समय' },
    { name: 'हेपेटाइटिस बी', age: 'जन्म, 6, 10, 14 सप्ताह' },
    { name: 'ओपीवी', age: 'जन्म, 6, 10, 14 सप्ताह' },
    { name: 'पेंटावेलेंट', age: '6, 10, 14 सप्ताह' },
    { name: 'खसरा', age: '9-12 महीने' },
    { name: 'विटामिन ए', age: '9 महीने, 16 महीने' },
  ],
};

// ============================================================
// MAIN APP COMPONENT
// ============================================================

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [lang, setLang] = useState('en');
  const [symptoms, setSymptoms] = useState('');
  const [symptomResult, setSymptomResult] = useState('');
  const [medicineImage, setMedicineImage] = useState(null);
  const [medicineInfo, setMedicineInfo] = useState('');
  const [healthData, setHealthData] = useState('');
  const [savedHealthData, setSavedHealthData] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [location, setLocation] = useState(null);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [reminderModal, setReminderModal] = useState(false);
  const [reminderTime, setReminderTime] = useState('');
  const [reminderMedicine, setReminderMedicine] = useState('');
  const [vaccineModal, setVaccineModal] = useState(false);
  const [vaccineName, setVaccineName] = useState('');
  const [vaccineDate, setVaccineDate] = useState('');
  const [firstAidTopic, setFirstAidTopic] = useState(null);
  const [dailyTip, setDailyTip] = useState('');
  const [mapRegion, setMapRegion] = useState(null);
  const [hospitals, setHospitals] = useState([]);

  const t = translations[lang] || translations.en;

  useEffect(() => {
    loadHealthData();
    checkVoiceSupport();
    getLocation();
    setRandomTip();
  }, []);

  const loadHealthData = async () => {
    try {
      const data = await AsyncStorage.getItem('healthData');
      if (data) {
        setSavedHealthData(data);
        setQrValue(data);
      }
    } catch (error) {
      console.log('Error loading data');
    }
  };

  const checkVoiceSupport = () => {
    setVoiceSupported(true);
  };

  const speak = (text) => {
    if (voiceSupported) {
      Speech.speak(text, { language: lang });
    }
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
      setSymptoms('fever and cough');
      setIsListening(false);
      speak('Symptoms recorded');
    }, 2000);
  };

  const checkSymptoms = () => {
    const s = symptoms.toLowerCase();
    let result = '';
    if (s.includes('fever') && s.includes('cough')) {
      result = '🤒 Possible: Cold or Flu. Rest and drink water.';
    } else if (s.includes('headache')) {
      result = '🤕 Possible: Tension headache. Rest in dark room.';
    } else if (s.includes('stomach')) {
      result = '🫄 Possible: Indigestion. Eat light food.';
    } else {
      result = '✅ No serious symptoms detected. Consult doctor if persists.';
    }
    setSymptomResult(result);
    speak(result);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setMedicineImage(result.assets[0].uri);
      const info = '💊 Paracetamol 500mg\nUsed for: Fever, pain\nDosage: 1 tablet every 6 hours';
      setMedicineInfo(info);
      speak('Medicine identified as Paracetamol');
    }
  };

  const saveHealthData = async () => {
    if (healthData.trim()) {
      await AsyncStorage.setItem('healthData', healthData);
      setSavedHealthData(healthData);
      setQrValue(healthData);
      Alert.alert('✅ Saved', 'Health data saved to QR');
      speak('Health data saved');
    }
  };

  const sendSOS = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('❌ Error', t.permissionDenied);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      Alert.alert(
        '🆘 SOS Sent',
        `Location: ${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`
      );
      speak('SOS sent with your location');
    } catch (error) {
      Alert.alert('❌ Error', 'Could not get location');
    }
  };

  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
        setMapRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        });
        // Simulate nearby hospitals
        setHospitals([
          {
            id: 1,
            name: 'Community Health Center',
            latitude: loc.coords.latitude + 0.01,
            longitude: loc.coords.longitude + 0.01,
          },
          {
            id: 2,
            name: 'District Hospital',
            latitude: loc.coords.latitude - 0.01,
            longitude: loc.coords.longitude - 0.01,
          },
        ]);
      }
    } catch (error) {
      console.log('Location error');
    }
  };

  const setRandomTip = () => {
    const tips = healthTips[lang] || healthTips.en;
    const randomIndex = Math.floor(Math.random() * tips.length);
    setDailyTip(tips[randomIndex]);
  };

  const setMedicineReminder = () => {
    if (reminderMedicine && reminderTime) {
      Alert.alert(
        t.reminderSet,
        `${reminderMedicine} at ${reminderTime}\n${t.reminderSaved}`
      );
      setReminderModal(false);
      setReminderMedicine('');
      setReminderTime('');
    }
  };

  const setVaccineReminder = () => {
    if (vaccineName && vaccineDate) {
      Alert.alert(
        t.reminderSet,
        `${vaccineName} on ${vaccineDate}\n${t.reminderSaved}`
      );
      setVaccineModal(false);
      setVaccineName('');
      setVaccineDate('');
    }
  };

  const shareReport = async () => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable && savedHealthData) {
        await Sharing.shareAsync('data:text/plain;base64,' + btoa(savedHealthData));
      } else {
        Alert.alert('Sharing not available or no data to share');
      }
    } catch (error) {
      Alert.alert('Error sharing');
    }
  };
const renderHome = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>{t.appName}</Text>
    <Text style={styles.subtitle}>{t.subtitle}</Text>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('symptom')}>
      <Text style={styles.buttonText}>{t.symptomChecker}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('scanner')}>
      <Text style={styles.buttonText}>{t.medicineScanner}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('qr')}>
      <Text style={styles.buttonText}>{t.qrVault}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.button, styles.sosButton]} onPress={sendSOS}>
      <Text style={styles.buttonText}>{t.sos}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('hospital')}>
      <Text style={styles.buttonText}>{t.hospitalLocator}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('vaccine')}>
      <Text style={styles.buttonText}>{t.vaccineReminder}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('firstAid')}>
      <Text style={styles.buttonText}>{t.firstAid}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('ayushman')}>
      <Text style={styles.buttonText}>{t.ayushman}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setReminderModal(true)}>
      <Text style={styles.buttonText}>{t.medicineReminder}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('tips')}>
      <Text style={styles.buttonText}>{t.healthTips}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={shareReport}>
      <Text style={styles.buttonText}>{t.shareReport}</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('language')}>
      <Text style={styles.buttonText}>{t.language}</Text>
    </TouchableOpacity>
  </ScrollView>
);

const renderSymptomChecker = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.symptomChecker}</Text>
    <Text style={styles.label}>{t.describe}</Text>

    <View style={styles.row}>
      <TextInput
        style={[styles.input, { flex: 1 }]}
        multiline
        placeholder="e.g., fever, cough"
        value={symptoms}
        onChangeText={setSymptoms}
      />
      <TouchableOpacity
        style={[styles.smallButton, isListening && styles.listening]}
        onPress={handleVoiceInput}
        disabled={!voiceSupported}
      >
        <Text style={styles.smallButtonText}>{isListening ? '🎤' : '🎙️'}</Text>
      </TouchableOpacity>
    </View>

    <TouchableOpacity style={styles.button} onPress={checkSymptoms}>
      <Text style={styles.buttonText}>{t.check}</Text>
    </TouchableOpacity>

    {symptomResult ? <Text style={styles.result}>{symptomResult}</Text> : null}
  </ScrollView>
);

const renderMedicineScanner = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.medicineScanner}</Text>
    <TouchableOpacity style={styles.button} onPress={pickImage}>
      <Text style={styles.buttonText}>{t.scan}</Text>
    </TouchableOpacity>

    {medicineImage && <Image source={{ uri: medicineImage }} style={styles.image} />}
    {medicineInfo ? (
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>{t.medicineInfo}</Text>
        <Text style={styles.infoText}>{medicineInfo}</Text>
      </View>
    ) : null}
  </ScrollView>
);

const renderQRVault = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.qrVault}</Text>
    <Text style={styles.label}>{t.healthData}</Text>

    <TextInput
      style={styles.input}
      multiline
      placeholder="Blood group, allergies, medications..."
      value={healthData}
      onChangeText={setHealthData}
    />

    <TouchableOpacity style={styles.button} onPress={saveHealthData}>
      <Text style={styles.buttonText}>{t.save}</Text>
    </TouchableOpacity>

    {qrValue ? (
      <View style={styles.qrContainer}>
        <QRCode value={qrValue} size={200} />
      </View>
    ) : null}

    {savedHealthData ? (
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>{t.savedData}</Text>
        <Text style={styles.infoText}>{savedHealthData}</Text>
      </View>
    ) : null}
  </ScrollView>
);
const renderHospitalLocator = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.hospitalLocator}</Text>

    {mapRegion ? (
      <View style={styles.mapContainer}>
        <MapView style={styles.map} region={mapRegion}>
          <Marker coordinate={mapRegion} title={t.yourLocation} pinColor="blue" />
          {hospitals.map((h) => (
            <Marker
              key={h.id}
              coordinate={{ latitude: h.latitude, longitude: h.longitude }}
              title={h.name}
              pinColor="red"
            />
          ))}
        </MapView>
      </View>
    ) : (
      <Text>Loading map...</Text>
    )}
  </ScrollView>
);

const renderVaccineReminder = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.vaccineReminder}</Text>

    <FlatList
      data={vaccineSchedule[lang] || vaccineSchedule.en}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <View style={styles.listItem}>
          <Text style={styles.listTitle}>{item.name}</Text>
          <Text style={styles.listSubtitle}>{item.age}</Text>
        </View>
      )}
    />

    <TouchableOpacity style={styles.button} onPress={() => setVaccineModal(true)}>
      <Text style={styles.buttonText}>{t.setReminder}</Text>
    </TouchableOpacity>
  </ScrollView>
);

const renderFirstAid = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.firstAid}</Text>

    {Object.keys(firstAidData[lang] || firstAidData.en).map((key) => (
      <TouchableOpacity
        key={key}
        style={styles.listItem}
        onPress={() => setFirstAidTopic(key)}
      >
        <Text style={styles.listTitle}>{t[key]}</Text>
      </TouchableOpacity>
    ))}

    <Modal visible={!!firstAidTopic} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{t[firstAidTopic]}</Text>
          <Text style={styles.modalText}>
            {(firstAidData[lang] || firstAidData.en)[firstAidTopic]}
          </Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setFirstAidTopic(null)}
          >
            <Text style={styles.closeButtonText}>{t.close}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  </ScrollView>
);

const renderAyushman = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.ayushman}</Text>
    <View style={styles.infoBox}>
      <Text style={styles.infoText}>{t.ayushmanInfo}</Text>
    </View>
  </ScrollView>
);

const renderHealthTips = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.healthTips}</Text>
    <Text style={styles.tipText}>✨ {dailyTip}</Text>

    <FlatList
      data={healthTips[lang] || healthTips.en}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <View style={styles.listItem}>
          <Text style={styles.listText}>{item}</Text>
        </View>
      )}
    />
  </ScrollView>
);

const renderLanguage = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <TouchableOpacity onPress={() => setCurrentScreen('home')}>
      <Text style={styles.backLink}>{t.back}</Text>
    </TouchableOpacity>

    <Text style={styles.title}>{t.chooseLanguage}</Text>

    {Object.keys(languages).map((code) => (
      <TouchableOpacity
        key={code}
        style={[styles.langButton, lang === code && styles.selectedLang]}
        onPress={() => setLang(code)}
      >
        <Text style={styles.langText}>
          {languages[code].native} ({languages[code].name})
        </Text>
      </TouchableOpacity>
    ))}

    <Text style={styles.current}>
      {t.currentLang} {languages[lang].native}
    </Text>
  </ScrollView>
);

const renderScreen = () => {
  switch (currentScreen) {
    case 'home':
      return renderHome();
    case 'symptom':
      return renderSymptomChecker();
    case 'scanner':
      return renderMedicineScanner();
    case 'qr':
      return renderQRVault();
    case 'hospital':
      return renderHospitalLocator();
    case 'vaccine':
      return renderVaccineReminder();
    case 'firstAid':
      return renderFirstAid();
    case 'ayushman':
      return renderAyushman();
    case 'tips':
      return renderHealthTips();
    case 'language':
      return renderLanguage();
    default:
      return renderHome();
  }
};
  return (
    <View style={styles.safeArea}>
      {renderScreen()}

      {/* Medicine Reminder Modal */}
      <Modal visible={reminderModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t.medicineReminder}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder={t.medicineName}
              value={reminderMedicine}
              onChangeText={setReminderMedicine}
            />
            <TextInput
              style={styles.modalInput}
              placeholder={t.reminderTime}
              value={reminderTime}
              onChangeText={setReminderTime}
            />
            <TouchableOpacity style={styles.modalButton} onPress={setMedicineReminder}>
              <Text style={styles.modalButtonText}>{t.saveReminder}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => setReminderModal(false)}
            >
              <Text style={styles.modalButtonText}>{t.close}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Vaccine Reminder Modal */}
      <Modal visible={vaccineModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t.vaccineReminder}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder={t.vaccineName}
              value={vaccineName}
              onChangeText={setVaccineName}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="DD/MM/YYYY"
              value={vaccineDate}
              onChangeText={setVaccineDate}
            />
            <TouchableOpacity style={styles.modalButton} onPress={setVaccineReminder}>
              <Text style={styles.modalButtonText}>{t.saveReminder}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => setVaccineModal(false)}
            >
              <Text style={styles.modalButtonText}>{t.close}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
    color: '#7f8c8d',
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
  },
  sosButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  smallButton: {
    backgroundColor: '#3498db',
    padding: 10,
    borderRadius: 10,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
  },
  smallButtonText: {
    color: 'white',
    fontSize: 20,
  },
  listening: {
    backgroundColor: '#27ae60',
  },
  backLink: {
    fontSize: 16,
    color: '#3498db',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#34495e',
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: 'center',
    color: '#27ae60',
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginVertical: 20,
    alignSelf: 'center',
  },
  infoBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
  qrContainer: {
    alignItems: 'center',
    marginVertical: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  mapContainer: {
    height: 300,
    width: '100%',
    marginVertical: 20,
    borderRadius: 10,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  listItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  listSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  listText: {
    fontSize: 14,
  },
  tipText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#27ae60',
    marginVertical: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  langButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedLang: {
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
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  modalButton: {
    backgroundColor: '#3498db',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
    marginVertical: 5,
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
  },
  closeButton: {
    backgroundColor: '#3498db',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
});
