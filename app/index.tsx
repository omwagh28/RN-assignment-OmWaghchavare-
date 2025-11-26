// app/index.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ConverterForm from '../src/components/ConverterForm';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unit Converter</Text>
      <Text style={styles.subtitle}>Length & Temperature</Text>
      <ConverterForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});
