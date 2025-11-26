// src/screens/Home.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ConverterForm from '../components/ConverterForm';


export default function Home() {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Unit Converter</Text>
        <Text style={styles.subtitle}>Length & Temperature</Text>

        <ConverterForm />

        <Text style={styles.footerHint}>
          Tip: switch the conversion type to move between length and temperature.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 24,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
    color: '#6b7280',
  },
  footerHint: {
    marginTop: 16,
    fontSize: 12,
    textAlign: 'center',
    color: '#9ca3af',
  },
});
