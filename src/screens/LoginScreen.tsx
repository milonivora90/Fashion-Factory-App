import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandCarousel from '../components/BrandCarousel';
import PhoneInput from '../components/PhoneInput';
import SocialButton from '../components/SocialButton';

// ─── Background decoration ────────────────────────────────────────────────────
// Mimics the vertical pill shapes visible behind the brand grid in the Figma.

function BackgroundStripes() {
  const stripes = [
    { left: -14, top: -30, height: 290 },
    { left: 42, top: 10, height: 260 },
    { left: 100, top: -20, height: 310 },
    { left: 158, top: 20, height: 250 },
    { left: 216, top: -10, height: 300 },
    { left: 274, top: 15, height: 270 },
    { left: 332, top: -25, height: 290 },
    { left: 390, top: 5, height: 255 },
  ];

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
      }}
    >
      {stripes.map((s, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: 28,
            height: s.height,
            borderRadius: 14,
            backgroundColor: 'rgba(229, 48, 58, 0.09)',
          }}
        />
      ))}
    </View>
  );
}

// ─── LoginScreen ──────────────────────────────────────────────────────────────

export default function LoginScreen() {
  const [phone, setPhone] = useState('');

  // Button becomes active only when the user has entered a full 10-digit number
  const isContinueEnabled = phone.length === 10;

  return (
    <View style={{ flex: 1, backgroundColor: '#FFF0F2' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF0F2" />

      {/* SafeAreaView handles notch/status-bar inset at top and home indicator at bottom */}
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={0}
        >
          {/* ── Hero Section ─────────────────────────────────── */}
          <View style={{ flex: 1, position: 'relative' }}>
            {/* Decorative pill stripes */}
            <BackgroundStripes />

            {/* Skip button — top-right, above stripes */}
            <View
              style={{
                alignItems: 'flex-end',
                paddingHorizontal: 16,
                paddingTop: 8,
                zIndex: 10,
              }}
            >
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Skip onboarding"
                style={{ paddingVertical: 6, paddingHorizontal: 4 }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: '#737373',
                    textDecorationLine: 'underline',
                  }}
                >
                  Skip
                </Text>
              </TouchableOpacity>
            </View>

            {/* Auto-scrolling brand carousel, centred in remaining hero space */}
            <View style={{ flex: 1, justifyContent: 'center', paddingBottom: 8 }}>
              <BrandCarousel />
            </View>
          </View>

          {/* ── Login Card ───────────────────────────────────── */}
          {/*
           *  Sits at the bottom of the screen. Rounded top corners + subtle
           *  top shadow give a floating "bottom sheet" effect.
           */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              paddingHorizontal: 24,
              paddingTop: 28,
              paddingBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.06,
              shadowRadius: 16,
              elevation: 10,
            }}
          >
            {/* Section title */}
            <Text
              style={{
                fontSize: 22,
                fontWeight: '700',
                color: '#1A1A1A',
                marginBottom: 20,
              }}
            >
              Log in or Sign up
            </Text>

            {/* Phone number input */}
            <PhoneInput value={phone} onChangeText={setPhone} />

            {/* Continue CTA — disabled (gray) until 10 digits are entered */}
            <TouchableOpacity
              disabled={!isContinueEnabled}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Continue"
              style={{
                marginTop: 16,
                height: 52,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isContinueEnabled ? '#E5303A' : '#D4D4D4',
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: isContinueEnabled ? '#FFFFFF' : '#8A8A8A',
                }}
              >
                Continue
              </Text>
            </TouchableOpacity>

            {/* "Or" divider */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 18,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: '#EBEBEB' }} />
              <Text
                style={{
                  marginHorizontal: 14,
                  fontSize: 13,
                  color: '#ABABAB',
                  fontWeight: '400',
                }}
              >
                Or
              </Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#EBEBEB' }} />
            </View>

            {/* Google sign-in */}
            <SocialButton
              icon="google"
              label="Continue with Google"
              onPress={() => {
                // TODO: integrate Google OAuth
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
