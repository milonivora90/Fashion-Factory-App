import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

interface PhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function PhoneInput({ value, onChangeText }: PhoneInputProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        borderWidth: 1.5,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        paddingHorizontal: 14,
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* ── Country Selector (flag + chevron) ────────────────── */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 8 }}
        accessibilityLabel="Select country code"
        accessibilityRole="button"
      >
        <Text style={{ fontSize: 22 }}>🇮🇳</Text>
        {/* Small downward chevron */}
        <Text style={{ fontSize: 11, color: '#888', marginLeft: 3, marginTop: 1 }}>
          ▾
        </Text>
      </TouchableOpacity>

      {/* ── Country Code ─────────────────────────────────────── */}
      <Text
        style={{
          fontSize: 15,
          fontWeight: '500',
          color: '#1A1A1A',
          paddingRight: 10,
        }}
      >
        +91
      </Text>

      {/* ── Vertical Separator ───────────────────────────────── */}
      <View
        style={{
          width: 1,
          height: 22,
          backgroundColor: '#E0E0E0',
          marginRight: 10,
        }}
      />

      {/* ── Number Field ─────────────────────────────────────── */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="9192687320"
        placeholderTextColor="#BABABA"
        keyboardType="phone-pad"
        maxLength={10}
        returnKeyType="done"
        accessibilityLabel="Mobile number"
        style={{
          flex: 1,
          fontSize: 15,
          color: '#1A1A1A',
          paddingVertical: 0, // removes default vertical padding on Android
        }}
      />
    </View>
  );
}
