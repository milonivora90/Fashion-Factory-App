import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

// ─── Google "G" badge ─────────────────────────────────────────────────────────
// Multi-colour letters approximate the Google wordmark logo without any
// external icon library dependency.

function GoogleG() {
  return (
    <View
      style={{
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Single bold G in Google Blue — universally recognisable */}
      <Text
        style={{
          fontSize: 17,
          fontWeight: '800',
          color: '#4285F4',
          lineHeight: 20,
        }}
      >
        G
      </Text>
    </View>
  );
}

// ─── SocialButton ─────────────────────────────────────────────────────────────

type SocialButtonProps = {
  /** Currently only 'google' is supported. Extend as needed. */
  icon: 'google';
  label: string;
  onPress: () => void;
};

export default function SocialButton({ icon, label, onPress }: SocialButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 52,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#E5E5E5',
        backgroundColor: '#FFFFFF',
        gap: 10,
      }}
    >
      {icon === 'google' && <GoogleG />}
      <Text
        style={{
          fontSize: 15,
          fontWeight: '600',
          color: '#1A1A1A',
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
