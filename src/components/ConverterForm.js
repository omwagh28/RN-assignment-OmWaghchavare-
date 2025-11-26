// src/components/ConverterForm.js
import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

// Conversion helper functions
const metersToFeet = (m) => m * 3.28084;
const feetToMeters = (ft) => ft / 3.28084;
const celsiusToFahrenheit = (c) => (c * 9) / 5 + 32;
const fahrenheitToCelsius = (f) => ((f - 32) * 5) / 9;

function getUnits(type) {
  switch (type) {
    case 'm-to-ft':
      return { from: 'meters', to: 'feet' };
    case 'ft-to-m':
      return { from: 'feet', to: 'meters' };
    case 'c-to-f':
      return { from: '°C', to: '°F' };
    case 'f-to-c':
      return { from: '°F', to: '°C' };
    default:
      return { from: '', to: '' };
  }
}

function convertNumber(value, type) {
  switch (type) {
    case 'm-to-ft':
      return metersToFeet(value);
    case 'ft-to-m':
      return feetToMeters(value);
    case 'c-to-f':
      return celsiusToFahrenheit(value);
    case 'f-to-c':
      return fahrenheitToCelsius(value);
    default:
      return value;
  }
}

export default function ConverterForm() {
  const [conversionType, setConversionType] = useState('m-to-ft');
  const [inputValue, setInputValue] = useState('');

  // Clean numeric input (digits, dot, minus)
  const handleChangeText = (text) => {
    const cleaned = text.replace(/[^0-9.\-]/g, '');
    setInputValue(cleaned);
  };

  const { units, resultText, explanation, isInvalid } = useMemo(() => {
    const units = getUnits(conversionType);
    const trimmed = inputValue.trim();

    if (!trimmed) {
      return {
        units,
        resultText: '—',
        explanation: 'Enter a value to see the result.',
        isInvalid: false,
      };
    }

    const num = parseFloat(trimmed);
    if (Number.isNaN(num)) {
      return {
        units,
        resultText: 'Invalid',
        explanation: 'Please enter a valid number.',
        isInvalid: true,
      };
    }

    const converted = convertNumber(num, conversionType);
    const display = converted.toFixed(2);

    return {
      units,
      resultText: display,
      explanation: `${num} ${units.from} = ${display} ${units.to}`,
      isInvalid: false,
    };
  }, [inputValue, conversionType]);

  // 👉 dynamic hint: different text for temperature vs length
  const isTemperature =
    conversionType === 'c-to-f' || conversionType === 'f-to-c';
  const hint =
    isTemperature
      ? 'Works for both positive and negative temperatures. Values update live as you type.'
      : 'Perfect for quick length conversions in everyday use. Values update live as you type.';

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Conversion type</Text>

      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={conversionType}
          onValueChange={(value) => setConversionType(value)}
          style={styles.picker}
        >
          <Picker.Item label="Meters → Feet" value="m-to-ft" />
          <Picker.Item label="Feet → Meters" value="ft-to-m" />
          <Picker.Item label="Celsius → Fahrenheit" value="c-to-f" />
          <Picker.Item label="Fahrenheit → Celsius" value="f-to-c" />
        </Picker>
      </View>

      <Text style={styles.sectionTitle}>
        Input {units.from ? `(${units.from})` : ''}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 1.75"
        placeholderTextColor="#9ca3af"
        value={inputValue}
        onChangeText={handleChangeText}
        keyboardType="numeric"
      />

      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>
          Result {units.to ? `(${units.to})` : ''}
        </Text>
        <Text
          style={[
            styles.resultValue,
            isInvalid && { color: '#dc2626' },
          ]}
        >
          {resultText}
        </Text>
      </View>

      <Text
        style={[
          styles.explanation,
          isInvalid && { color: '#dc2626' },
        ]}
      >
        {explanation}
      </Text>

      <Text style={styles.hintText}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 4,
    backgroundColor: '#f9fafb',
  },
  picker: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  resultContainer: {
    marginTop: 4,
    marginBottom: 4,
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    color: '#111827',
  },
  resultValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  explanation: {
    marginTop: 6,
    fontSize: 13,
    color: '#4b5563',
  },
  hintText: {
    marginTop: 12,
    fontSize: 11,
    color: '#9ca3af',
  },
});
